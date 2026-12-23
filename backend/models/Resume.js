const mongoose = require("mongoose");

// ==========================================
// DAY 20 - TASK 3
// SAIRA RESUME MODEL
// ==========================================

const resumeSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    originalName: {
        type: String,
        required: true
    },

    fileName: {
        type: String,
        required: true
    },

    filePath: {
        type: String,
        required: true
    },

    fileSize: {
        type: Number,
        required: true
    },

    mimeType: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;