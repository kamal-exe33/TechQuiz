const mongoose = require("mongoose");

const quizSessionSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    category: {
        type: String,
        required: true
    },

    questionIds: {
        type: [Number],
        required: true
    },

    answeredQuestions: {
        type: Map,
        of: Number,
        default: {}
    },
    
    submitted: {
    type: Boolean,
    default: false
    },

    expiresAt: {
        type: Date,
        required: true,
        expires: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("QuizSession", quizSessionSchema);