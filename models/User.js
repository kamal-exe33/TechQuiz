const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 60
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
        type: String,
        required: function() {
            return this.authProvider === "local";
        },
        minlength: 8,
        select: false
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
    authProvider: {
        type: String,
        enum: ["local", "google"],
        default: "local"
    },
    passwordResetTokenHash: {
    type: String,
    select: false
    },
    passwordResetExpires: {
    type: Date,
    select: false
    },
    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student"
    },
    tokenVersion: {
    type: Number,
    default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);