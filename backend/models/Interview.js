const mongoose = require("mongoose");

// Individual interview question structure
const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true
    },

    expectedAnswer: {
        type: String,
        default: ""
    },

    expectedKeywords: {
        type: [String],
        default: []
    },

    answer: {
        type: String,
        default: ""
    },

    score: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },

    similarityScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },

    keywordCoverage: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },

    matchedKeywords: {
        type: [String],
        default: []
    },

    missingKeywords: {
        type: [String],
        default: []
    },

    feedback: {
        type: String,
        default: ""
    }
});

// Main interview structure
const interviewSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    resume: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Resume"
    },

    candidateName: {
        type: String,
        required: true,
        trim: true
    },

    difficulty: {
        type: String,
        required: true,
        enum: ["Beginner", "Intermediate", "Moderate"]
    },

    duration: {
        type: Number,
        required: true,
        enum: [10, 20, 30]
    },

    totalQuestions: {
        type: Number,
        default: 5,
        min: 1
    },

    questions: {
        type: [questionSchema],
        default: []
    },

    status: {
        type: String,
        enum: ["Scheduled", "In Progress", "Completed", "Cancelled"],
        default: "Scheduled"
    },

    overallScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },

    performance: {
        type: String,
        enum: [
            "Excellent",
            "Good",
            "Average",
            "Needs Improvement"
        ],
        default: "Needs Improvement"
    },

    strengths: {
        type: [String],
        default: []
    },

    improvements: {
        type: [String],
        default: []
    },

    suggestions: {
        type: [String],
        default: []
    },

    startedAt: {
        type: Date
    },

    completedAt: {
        type: Date
    }

}, { timestamps: true });

const Interview = mongoose.model("Interview", interviewSchema);

module.exports = Interview;