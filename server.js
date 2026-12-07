require("dotenv").config();

process.env.MONGODB_URI = (process.env.MONGODB_URI || "")
    .replace(/^["']+|["']+$/g, "");

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const authRoutes = require("./routes/authRoutes");
const quizRoutes = require("./routes/quizRoutes");
const User = require("./models/User");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);

app.get("/", (req, res) => {
    res.redirect("/account.html");
});

async function checkLogin(req, res, next) {
    try {
        const token = req.cookies?.techquiz_token;

        if (!token || !process.env.JWT_SECRET) {
            return res.redirect("/account.html");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findOne({
            _id: decoded.userId,
            $or: [
                { tokenVersion: decoded.tokenVersion ?? 0 },
                { tokenVersion: { $exists: false } }
            ]
        }).select("_id");

        if (!user) {
            return res.redirect("/account.html");
        }

        req.user = user;
        next();

    } catch (error) {
        return res.redirect("/account.html");
    }
}

// Protect homepage
app.get("/index.html", checkLogin, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Protect dashboard
app.get("/dashboard.html", checkLogin, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

// Serve remaining public files
app.use(express.static(path.join(__dirname, "public")));

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "TechQuiz backend is running",
        database: mongoose.connection.readyState === 1
            ? "connected"
            : "disconnected"
    });
});

// Start server
async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing in .env");
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in .env");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`TechQuiz server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();