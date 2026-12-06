const express = require("express");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const QuizAttempt = require("../models/QuizAttempt");
const QuizSession = require("../models/QuizSession");
const questions = require("../data/questions");

const router = express.Router();

const SESSION_COOKIE = "techquiz_quiz_session";
const SESSION_DURATION = 30 * 60 * 1000;


// GET QUESTIONS BY CATEGORY
function getQuestionsForCategory(category) {
    if (typeof category !== "string") return [];

    const selectedCategory = category.trim().toLowerCase();

    if (selectedCategory === "all") {
        return questions;
    }

    return questions.filter(
        item => item.category.toLowerCase() === selectedCategory
    );
}


// AUTHENTICATION MIDDLEWARE
async function requireAuth(req, res, next) {
    try {
        const token = req.cookies?.techquiz_token;

        if (!token) {
            return res.status(401).json({
                message: "Please log in to continue."
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findOne({
            _id: decoded.userId,
            $or: [
                { tokenVersion: decoded.tokenVersion ?? 0 },
                { tokenVersion: { $exists: false } }
            ]
        }).select("_id name email");

        if (!user) {
            return res.status(401).json({
                message: "User account not found."
            });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Your session is invalid or expired. Please log in again."
        });
    }
}


// SESSION COOKIE OPTIONS
function sessionCookieOptions() {
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: SESSION_DURATION,
        path: "/api/quiz"
    };
}


// GET QUIZ QUESTIONS AND CREATE SESSION
router.get("/questions", requireAuth, async (req, res) => {
    try {
        const { category } = req.query;

        if (typeof category !== "string" || !category.trim()) {
            return res.status(400).json({
                message: "Please select a valid category."
            });
        }

        const categoryQuestions = getQuestionsForCategory(category);

        if (!categoryQuestions.length) {
            return res.status(404).json({
                message: "No questions found for this category."
            });
        }

        const session = await QuizSession.create({
            user: req.user._id,
            category: category.trim(),
            questionIds: categoryQuestions.map((_, index) => index),
            expiresAt: new Date(Date.now() + SESSION_DURATION)
        });

        res.cookie(
            SESSION_COOKIE,
            session._id.toString(),
            sessionCookieOptions()
        );

        const safeQuestions = categoryQuestions.map(
            (item, questionIndex) => ({
                questionId: questionIndex,
                category: item.category,
                question: item.question,

                answers: item.answers.map(
                    (answer, answerIndex) => ({
                        answerId: answerIndex,
                        text: answer.text
                    })
                )
            })
        );

        return res.json({
            sessionId: session._id,
            category: category.trim(),
            questions: safeQuestions
        });

    } catch (error) {
        console.error("Question loading error:", error.message);

        return res.status(500).json({
            message: "Unable to load quiz questions."
        });
    }
});


// VERIFY AND SAVE SELECTED ANSWER
router.post("/answer", requireAuth, async (req, res) => {
    try {
        const { category, questionId, answerId } = req.body;

        const sessionId =
            req.body.sessionId ||
            req.cookies?.[SESSION_COOKIE];

        if (
            typeof sessionId !== "string" ||
            typeof category !== "string" ||
            !Number.isInteger(questionId) ||
            (answerId !== null && !Number.isInteger(answerId))
        ) {
            return res.status(400).json({
                message: "Invalid answer request."
            });
        }

        const session = await QuizSession.findOne({
            _id: sessionId,
            user: req.user._id,
            category: category.trim(),
            expiresAt: { $gt: new Date() }
        });

        if (!session) {
            return res.status(400).json({
                message: "Quiz session expired or invalid. Please restart the quiz."
            });
        }

        if (!session.questionIds.includes(questionId)) {
            return res.status(400).json({
                message: "Invalid question."
            });
        }

        const categoryQuestions = getQuestionsForCategory(category);
        const question = categoryQuestions[questionId];

        if (!question) {
            return res.status(400).json({
                message: "Question not found."
            });
        }

        if (
            answerId !== null &&
            (answerId < 0 || answerId >= question.answers.length)
        ) {
            return res.status(400).json({
                message: "Invalid selected answer."
            });
        }

        const storedAnswerId = answerId === null ? -1 : answerId;
        const answerKey = `answeredQuestions.${questionId}`;

        const updatedSession = await QuizSession.findOneAndUpdate(
            {
                _id: session._id,
                user: req.user._id,
                [answerKey]: { $exists: false }
            },
            {
                $set: {
                    [answerKey]: storedAnswerId
                }
            },
            {
                returnDocument: "after"
            }
        );

        if (!updatedSession) {
            return res.status(409).json({
                message: "This question has already been answered."
            });
        }

        const correctAnswerId = question.answers.findIndex(
            answer => answer.correct === true
        );

        return res.json({
            isCorrect:
                answerId !== null &&
                answerId === correctAnswerId,

            correctAnswerId
        });

    } catch (error) {
        console.error("Answer verification error:", error.message);

        return res.status(500).json({
            message: "Unable to verify answer."
        });
    }
});


// SUBMIT QUIZ AND SAVE RESULT
router.post("/submit", requireAuth, async (req, res) => {
    try {
        const { category, answers } = req.body;

        const sessionId =
            req.body.sessionId ||
            req.cookies?.[SESSION_COOKIE];

        if (
            typeof sessionId !== "string" ||
            typeof category !== "string" ||
            !category.trim() ||
            !Array.isArray(answers)
        ) {
            return res.status(400).json({
                message: "Invalid quiz submission."
            });
        }

        const session = await QuizSession.findOne({
            _id: sessionId,
            user: req.user._id,
            category: category.trim(),
            expiresAt: { $gt: new Date() }
        });

        if (!session) {
            return res.status(400).json({
                message: "Quiz session expired or invalid. Please restart the quiz."
            });
        }

        const categoryQuestions = getQuestionsForCategory(category);

        if (
            !categoryQuestions.length ||
            answers.length !== session.questionIds.length
        ) {
            return res.status(400).json({
                message: "Invalid number of quiz answers."
            });
        }

        const submittedIds = new Set();
        let score = 0;

        for (const answer of answers) {
            const { questionId, answerId } = answer;

            if (
                !Number.isInteger(questionId) ||
                !session.questionIds.includes(questionId) ||
                submittedIds.has(questionId)
            ) {
                return res.status(400).json({
                    message: "Invalid question data."
                });
            }

            if (
                answerId !== null &&
                !Number.isInteger(answerId)
            ) {
                return res.status(400).json({
                    message: "Invalid answer data."
                });
            }

            const question = categoryQuestions[questionId];

            if (
                answerId !== null &&
                (
                    answerId < 0 ||
                    answerId >= question.answers.length
                )
            ) {
                return res.status(400).json({
                    message: "Invalid selected answer."
                });
            }

            const answerKey = String(questionId);

            if (!session.answeredQuestions.has(answerKey)) {
                return res.status(400).json({
                    message: "Some questions have not been answered."
                });
            }

            const savedAnswerId =
                session.answeredQuestions.get(answerKey);

            const submittedAnswerId =
                answerId === null ? -1 : answerId;

            if (savedAnswerId !== submittedAnswerId) {
                return res.status(400).json({
                    message: "Submitted answers do not match the quiz session."
                });
            }

            submittedIds.add(questionId);

            if (
                savedAnswerId >= 0 &&
                question.answers[savedAnswerId].correct === true
            ) {
                score++;
            }
        }

        if (submittedIds.size !== session.questionIds.length) {
            return res.status(400).json({
                message: "Some questions are missing."
            });
        }

        const total = session.questionIds.length;

        const percentage = Math.round(
            (score / total) * 100
        );

        // Atomically claim the session to prevent duplicate submissions.
        const claimedSession = await QuizSession.findOneAndUpdate(
            {
                _id: session._id,
                user: req.user._id,
                expiresAt: { $gt: new Date() },
                $or: [
                    { submitted: false },
                    { submitted: { $exists: false } }
                ]
            },
            {
                $set: { submitted: true }
            },
            { returnDocument: "after" }
        );

        if (!claimedSession) {
            return res.status(409).json({
                message: "This quiz has already been submitted."
            });
        }

        let attempt;

        try {
            attempt = await QuizAttempt.create({
                user: req.user._id,
                category: category.trim(),
                score,
                total,
                percentage
            });
        } catch (error) {
            // Release the claim if saving the result fails.
            await QuizSession.updateOne(
                {
                    _id: claimedSession._id,
                    user: req.user._id
                },
                {
                    $set: { submitted: false }
                }
            );

            throw error;
        }

        await QuizSession.deleteOne({
            _id: claimedSession._id,
            user: req.user._id
        });

        res.clearCookie(SESSION_COOKIE, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/api/quiz"
        });

        return res.status(201).json({
            message: "Quiz result saved successfully.",
            result: {
                score,
                total,
                percentage
            },
            attempt
        });

    } catch (error) {
        console.error("Quiz submission error:", error.message);

        return res.status(500).json({
            message: "Unable to submit quiz."
        });
    }
});

// DASHBOARD DATA
router.get("/dashboard", requireAuth, async (req, res) => {
    try {
        const userId = req.user._id;
        const timeZone = "Asia/Kolkata";

        // Get date in India timezone as YYYY-MM-DD
        const getIndiaDateKey = (date) => {
            return new Intl.DateTimeFormat("en-CA", {
                timeZone,
                year: "numeric",
                month: "2-digit",
                day: "2-digit"
            }).format(date);
        };

        // Convert India date boundaries to UTC
        const getIndiaDateStart = (dateKey) => {
            return new Date(`${dateKey}T00:00:00+05:30`);
        };

        const todayKey = getIndiaDateKey(new Date());
        const today = new Date(`${todayKey}T00:00:00+05:30`);

        const weeklyStart = new Date(today);
        weeklyStart.setUTCDate(weeklyStart.getUTCDate() - 6);

        const [
            summaryRows,
            categoryRows,
            bestAttempt,
            recentAttempts,
            weeklyAttempts
        ] = await Promise.all([

            QuizAttempt.aggregate([
                { $match: { user: userId } },
                {
                    $group: {
                        _id: null,
                        totalAttempts: { $sum: 1 },
                        averagePercentage: { $avg: "$percentage" },
                        totalCorrect: { $sum: "$score" },
                        totalQuestions: { $sum: "$total" }
                    }
                }
            ]),

            QuizAttempt.aggregate([
                { $match: { user: userId } },
                {
                    $group: {
                        _id: "$category",
                        attempts: { $sum: 1 },
                        averagePercentage: { $avg: "$percentage" },
                        bestPercentage: { $max: "$percentage" }
                    }
                },
                { $sort: { averagePercentage: -1 } }
            ]),

            QuizAttempt.findOne({ user: userId })
                .sort({ percentage: -1, createdAt: -1 })
                .lean(),

            QuizAttempt.find({ user: userId })
                .sort({ createdAt: -1 })
                .limit(10)
                .lean(),

            QuizAttempt.find({
                user: userId,
                createdAt: { $gte: weeklyStart }
            })
                .select("percentage createdAt")
                .lean()
        ]);

        const summary = summaryRows[0] || {};
        const weeklyMap = new Map();

        weeklyAttempts.forEach(attempt => {
            const dateKey = getIndiaDateKey(attempt.createdAt);

            if (!weeklyMap.has(dateKey)) {
                weeklyMap.set(dateKey, {
                    attempts: 0,
                    totalPercentage: 0
                });
            }

            const day = weeklyMap.get(dateKey);

            day.attempts++;
            day.totalPercentage += attempt.percentage;
        });

        const weeklyProgress = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setUTCDate(date.getUTCDate() - i);

            const key = getIndiaDateKey(date);
            const day = weeklyMap.get(key);

            weeklyProgress.push({
                date: key,
                attempts: day?.attempts || 0,
                averagePercentage: day
                    ? Math.round(day.totalPercentage / day.attempts)
                    : 0
            });
        }

        return res.json({
            user: {
                name: req.user.name,
                email: req.user.email
            },

            stats: {
                totalAttempts: summary.totalAttempts || 0,

                averagePercentage: Math.round(
                    summary.averagePercentage || 0
                ),

                totalCorrect: summary.totalCorrect || 0,
                totalQuestions: summary.totalQuestions || 0,

                bestScore: bestAttempt
                    ? {
                        score: bestAttempt.score,
                        total: bestAttempt.total,
                        percentage: bestAttempt.percentage
                    }
                    : null
            },

            categoryPerformance: categoryRows.map(item => ({
                category: item._id,
                attempts: item.attempts,
                averagePercentage: Math.round(item.averagePercentage),
                bestPercentage: item.bestPercentage
            })),

            weeklyProgress,
            recentAttempts
        });

    } catch (error) {
        console.error("Dashboard error:", error.message);

        return res.status(500).json({
            message: "Unable to load dashboard data."
        });
    }
});


module.exports = router;