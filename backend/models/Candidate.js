// ==========================================
// SAIRA - CANDIDATE MODEL
// ==========================================

const mongoose = require("mongoose");

// Candidate Schema
const candidateSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    skills: {
        type: [String],
        default: []
    }

}, {
    timestamps: true
});

// Create Candidate Model
const Candidate = mongoose.model(
    "Candidate",
    candidateSchema
);

module.exports = Candidate;