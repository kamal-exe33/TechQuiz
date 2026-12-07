const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const rateLimit = require("express-rate-limit");
const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");

const router = express.Router();
const googleClient = new OAuth2Client();

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false
});

const cookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000
};

function setAuthCookie(res, user) {
    const token = jwt.sign(
        {
            userId: user._id.toString(),
            tokenVersion: user.tokenVersion || 0
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.cookie("techquiz_token", token, cookieOptions);
}

function sendUserResponse(res, user, statusCode = 200) {
    setAuthCookie(res, user);

    return res.status(statusCode).json({
        message: statusCode === 201 ? "Account created successfully." : "Login successful.",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
}

router.get("/google/config", (req, res) => {
    if (!process.env.GOOGLE_CLIENT_ID) {
        return res.status(503).json({
            message: "Google Sign-In is not configured."
        });
    }

    return res.json({
        clientId: process.env.GOOGLE_CLIENT_ID
    });
});

router.post("/signup", authLimiter, async (req, res) => {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({ message: "Authentication is not configured." });
    }

    if (name.length < 2 || name.length > 60) {
        return res.status(400).json({ message: "Name must be between 2 and 60 characters." });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "Please enter a valid email address." });
    }

    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({ message: "Password must be at least 8 characters and no more than 72 bytes." });
    }

    try {
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: "An account with this email already exists." });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            authProvider: "local"
        });

        return sendUserResponse(res, user, 201);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "An account with this email already exists." });
        }

        console.error("Signup failed:", error.message);

        return res.status(500).json({
            message: "Unable to create the account right now."
        });
    }
});
router.post("/forgot-password", authLimiter, async (req, res) => {
    const email = typeof req.body?.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";

    const genericMessage =
        "If an account exists for this email, a password reset link will be sent.";

    if (!email) {
        return res.status(400).json({
            message: "Please enter your email address."
        });
    }

    if (!process.env.RESEND_API_KEY ||
        !process.env.RESEND_FROM_EMAIL ||
        !process.env.APP_BASE_URL) {
        return res.status(503).json({
            message: "Password reset email service is not configured."
        });
    }

    try {
        const user = await User.findOne({
            email,
            authProvider: "local"
        });

        if (!user) {
            return res.json({ message: genericMessage });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        const tokenHash = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.passwordResetTokenHash = tokenHash;
        user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);

        await user.save();

        const baseUrl = process.env.APP_BASE_URL.replace(/\/+$/, "");
        const resetUrl =
            `${baseUrl}/reset-password.html?token=${encodeURIComponent(resetToken)}`;
        try {
            const emailResponse = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    from: `TechQuiz <${process.env.RESEND_FROM_EMAIL}>`,
                    to: [user.email],
                    subject: "Reset your TechQuiz password",
                    text: `Use this link to reset your TechQuiz password: ${resetUrl}. This link expires in 15 minutes.`,
                    html: `
                        <h2>Reset your TechQuiz password</h2>
                        <p>We received a request to reset your password.</p>
                        <p><a href="${resetUrl}">Reset Password</a></p>
                        <p>This link expires in 15 minutes.</p>
                        <p>If you did not request this, you can ignore this email.</p>
                     `
                })
            });

        const emailResult = await emailResponse.json();

        if (!emailResponse.ok) {
            throw new Error(emailResult.message || "Resend email delivery failed.");
        }


        
        } catch (mailError) {
            user.passwordResetTokenHash = null;
            user.passwordResetExpires = null;
            await user.save();
            throw mailError;
        }

        return res.json({ message: genericMessage });

    } catch (error) {
        console.error("Forgot password failed:", error.message);

        return res.status(500).json({
            message: "Unable to process your request right now. Please try again."
        });
    }
});


router.post("/reset-password", authLimiter, async (req, res) => {
    const token = typeof req.body?.token === "string"
        ? req.body.token
        : "";

    const password = typeof req.body?.password === "string"
        ? req.body.password
        : "";

    if (!/^[a-f0-9]{64}$/i.test(token)) {
        return res.status(400).json({
            message: "Invalid or expired reset link."
        });
    }

    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            message: "Password must be at least 8 characters and no more than 72 bytes."
        });
    }

    try {
        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            passwordResetTokenHash: tokenHash,
            passwordResetExpires: { $gt: new Date() },
            authProvider: "local"
        }).select("+passwordResetTokenHash +passwordResetExpires");

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired reset link."
            });
        }

        user.password = await bcrypt.hash(password, 12);
        user.tokenVersion = (user.tokenVersion || 0) + 1;
        user.passwordResetTokenHash = null;
        user.passwordResetExpires = null;

        await user.save();

        return res.json({
            message: "Password reset successfully. You can now sign in."
        });

    } catch (error) {
        console.error("Password reset failed:", error.message);

        return res.status(500).json({
            message: "Unable to reset your password right now."
        });
    }
});

router.post("/login", authLimiter, async (req, res) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({ message: "Authentication is not configured." });
    }

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    try {
        const user = await User.findOne({ email }).select("+password");

        if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password." });
        }

        return sendUserResponse(res, user);
    } catch (error) {
        console.error("Login failed:", error.message);

        return res.status(500).json({
            message: "Unable to log in right now."
        });
    }
});

router.post("/google", authLimiter, async (req, res) => {
    const credential = typeof req.body?.credential === "string" ? req.body.credential : "";

    if (!process.env.JWT_SECRET || !process.env.GOOGLE_CLIENT_ID) {
        return res.status(500).json({
            message: "Google authentication is not configured."
        });
    }

    if (!credential) {
        return res.status(400).json({
            message: "Google credential is required."
        });
    }

    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload || !payload.sub || !payload.email || payload.email_verified !== true) {
            return res.status(401).json({
                message: "Google account verification failed."
            });
        }

        const email = payload.email.trim().toLowerCase();

        let user = await User.findOne({ googleId: payload.sub });

        if (!user) {
            user = await User.findOne({ email });

            if (user) {
                if (user.googleId && user.googleId !== payload.sub) {
                    return res.status(409).json({
                        message: "This email is already linked to another Google account."
                    });
                }

                user.googleId = payload.sub;
                await user.save();
            } else {
                const name = typeof payload.name === "string" && payload.name.trim()
                    ? payload.name.trim().slice(0, 60)
                    : "Google Student";

                user = await User.create({
                    name,
                    email,
                    googleId: payload.sub,
                    authProvider: "google"
                });
            }
        }

        return sendUserResponse(res, user);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "This Google account is already registered."
            });
        }

        console.error("Google sign-in failed:", error.message);

        return res.status(401).json({
            message: "Google sign-in could not be verified."
        });
    }
});

router.post("/logout", (req, res) => {
    res.clearCookie("techquiz_token", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    });

    return res.json({
        message: "Logged out successfully."
    });
});

router.get("/me", async (req, res) => {
    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "Authentication is not configured."
        });
    }

    const token = req.cookies?.techquiz_token;

    if (!token) {
        return res.status(401).json({
            message: "Please log in first."
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findOne({
            _id: decoded.userId,
            $or: [
                { tokenVersion: decoded.tokenVersion ?? 0 },
                { tokenVersion: { $exists: false } }
            ]       
        }).select("name email role createdAt");

        if (!user) {
            return res.status(401).json({
                message: "User account not found."
            });
        }

        return res.json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        return res.status(401).json({
            message: "Your session is invalid or expired. Please log in again."
        });
    }
});

module.exports = router;