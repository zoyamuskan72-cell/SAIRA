const express = require("express");
const axios = require("axios");
const fs = require("fs/promises");
const { Blob } = require("node:buffer");

const Resume = require("../models/Resume");
const Interview = require("../models/Interview");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();
// Python AI Service URL
const AI_SERVICE_URL =
    process.env.AI_SERVICE_URL || "http://127.0.0.1:8000";
// Test communication with Python AI Service
router.get("/health", async (req, res) => {
    try {
        const response = await axios.get(
            `${AI_SERVICE_URL}/health`
        );

        res.status(200).json({
            success: true,
            message: "Node.js successfully connected to Python AI Service!",
            pythonResponse: response.data
        });

    } catch (error) {
        console.error(
            "Python AI Service Connection Failed:",
            error.message
        );

        res.status(503).json({
            success: false,
            message: "Unable to connect to Python AI Service."
        });
    }
});
// Analyze resume using Python AI Service
router.post("/analyze-resume", async (req, res) => {
    try {
        const response = await axios.post(
            `${AI_SERVICE_URL}/analyze-resume`,
            {
                resume_text: req.body.resume_text
            }
        );

        res.status(200).json(response.data);

    } catch (error) {
        console.error("Resume Analysis Failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to analyze resume."
        });
    }
});
// Generate personalized interview questions
router.post("/generate-questions", async (req, res) => {
    try {
        const response = await axios.post(
            `${AI_SERVICE_URL}/generate-questions`,
            {
                skills: req.body.skills,
                difficulty: req.body.difficulty,
                total_questions: req.body.total_questions
            }
        );

        res.status(200).json(response.data);

    } catch (error) {
        console.error("Question Generation Failed:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to generate interview questions."
        });
    }
});
// ==========================================
// DAY 40 - EVALUATE CANDIDATE ANSWER
// ==========================================

router.post(
    "/evaluate-answer",
    authMiddleware,
    async (req, res) => {

        try {

            const {
                question,
                answer,
                expected_answer,
                expected_keywords
            } = req.body;

            if (
                !question ||
                !answer ||
                !expected_answer ||
                !Array.isArray(expected_keywords) ||
                expected_keywords.length === 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "All answer evaluation fields are required."
                });
            }

            const response = await axios.post(
                `${AI_SERVICE_URL}/evaluate-answer`,
                {
                    question,
                    answer,
                    expected_answer,
                    expected_keywords
                }
            );

            res.status(200).json(response.data);

        } catch (error) {

            console.error(
                "Answer Evaluation Failed:",
                error.response?.data || error.message
            );

            res.status(500).json({
                success: false,
                message: "Unable to evaluate candidate answer."
            });

        }

    }
);
// ==========================================
// DAY 40 - EVALUATE ALL INTERVIEW ANSWERS
// ==========================================
// ==========================================
// DAY 40 - EVALUATE ALL INTERVIEW ANSWERS
// AND CALCULATE OVERALL PERFORMANCE
// ==========================================

router.post(
    "/evaluate-interview",
    authMiddleware,
    async (req, res) => {

        try {

            const {
    answers,
    candidateName,
    resumeId,
    difficulty,
    duration
} = req.body;

            // Validate submitted answers
            if (
                !Array.isArray(answers) ||
                answers.length === 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide interview answers."
                });
            }

            const evaluationResults = [];

            // Evaluate every answer using Python AI Service
            for (const item of answers) {

                if (
                    !item.question ||
                    !item.answer ||
                    !item.expected_answer ||
                    !Array.isArray(item.expected_keywords) ||
                    item.expected_keywords.length === 0
                ) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid interview answer data."
                    });
                }

                const response = await axios.post(
                    `${AI_SERVICE_URL}/evaluate-answer`,
                    {
                        question: item.question,
                        answer: item.answer,
                        expected_answer: item.expected_answer,
                        expected_keywords: item.expected_keywords
                    }
                );

                evaluationResults.push({
                     question: item.question,
                    answer: item.answer,
                    expected_answer: item.expected_answer,
                    expected_keywords: item.expected_keywords,
                    evaluation: response.data.evaluation
            });

             }

            // ==================================
            // CALCULATE OVERALL INTERVIEW SCORE
            // ==================================

            const totalScore = evaluationResults.reduce(
                (sum, item) => {
                    return sum + Number(
                        item.evaluation.final_score || 0
                    );
                },
                0
            );

            const overallScore = Number(
                (totalScore / evaluationResults.length).toFixed(2)
            );

            // ==================================
            // DETERMINE OVERALL PERFORMANCE
            // ==================================

            let performance;

            if (overallScore >= 85) {
                performance = "Excellent";
            } else if (overallScore >= 70) {
                performance = "Good";
            } else if (overallScore >= 50) {
                performance = "Average";
            } else {
                performance = "Needs Improvement";
            }

            // ==================================
            // COMBINE FEEDBACK FROM ALL ANSWERS
            // ==================================

            const strengths = [
                ...new Set(
                    evaluationResults.flatMap(
                        item => item.evaluation.feedback?.strengths || []
                    )
                )
            ];

            const improvements = [
                ...new Set(
                    evaluationResults.flatMap(
                        item => item.evaluation.feedback?.improvements || []
                    )
                )
            ];

            const suggestions = [
                ...new Set(
                    evaluationResults.flatMap(
                        item => item.evaluation.feedback?.suggestions || []
                    )
                )
            ];

            // ==================================
            // SEND FINAL INTERVIEW RESULTS
            // ==================================

            // ==========================================
// SAVE COMPLETED INTERVIEW IN MONGODB
// ==========================================

const savedInterview = await Interview.create({

    user: req.user.userId,

    resume: resumeId || undefined,

    candidateName: candidateName || "SAIRA Candidate",

    difficulty: difficulty || "Beginner",

    duration: Number(duration) || 10,

    totalQuestions: evaluationResults.length,

    questions: evaluationResults.map(item => ({

        questionText: item.question,

        answer: item.answer,

        score: item.evaluation.final_score,

        expectedAnswer: item.expected_answer || "",

        expectedKeywords: item.expected_keywords || [],

        similarityScore: item.evaluation.similarity_score,

        keywordCoverage: item.evaluation.keyword_coverage,

        matchedKeywords: item.evaluation.matched_keywords,

        missingKeywords: item.evaluation.missing_keywords,

        feedback: [
            ...(item.evaluation.feedback?.strengths || []),
            ...(item.evaluation.feedback?.improvements || []),
            ...(item.evaluation.feedback?.suggestions || [])
        ].join(" ")

    })),

    status: "Completed",

    overallScore,

    performance,

    strengths,

    improvements,

    suggestions,

    completedAt: new Date()

});

// ==========================================
// RETURN COMPLETED INTERVIEW RESULTS
// ==========================================

res.status(200).json({

    success: true,

    message: "Interview evaluated and saved successfully!",

    interviewId: savedInterview._id,

    totalEvaluated: evaluationResults.length,

    overallScore,

    performance,

    strengths,

    improvements,

    suggestions,

    results: evaluationResults

});

        } catch (error) {

            console.error(
                "Interview Evaluation Failed:",
                error.response?.data || error.message
            );

            res.status(500).json({
                success: false,
                message: "Unable to evaluate interview answers."
            });

        }

    }
);
// ==========================================
// DAY 34 - RESUME PROCESSING INTEGRATION
// Extract resume text and analyze skills
// ==========================================

router.post(
    "/process-resume/:resumeId",
    authMiddleware,
    async (req, res) => {

        try {

            // Find resume belonging to logged-in user
            const resume = await Resume.findOne({
                _id: req.params.resumeId,
                user: req.user.userId
            });

            if (!resume) {
                return res.status(404).json({
                    success: false,
                    message: "Resume not found."
                });
            }

            // Read uploaded PDF
            const fileBuffer = await fs.readFile(
                resume.filePath
            );

            // Prepare PDF for Python AI Service
            const formData = new FormData();

            const pdfBlob = new Blob(
                [fileBuffer],
                { type: "application/pdf" }
            );

            formData.append(
                "file",
                pdfBlob,
                resume.originalName
            );

            // Step 1: Extract resume text using Python
            const extractionResponse = await axios.post(
                `${AI_SERVICE_URL}/extract-resume`,
                formData
            );

            const resumeText =
                extractionResponse.data.resume_text;

            // Step 2: Analyze extracted resume text
            const analysisResponse = await axios.post(
                `${AI_SERVICE_URL}/analyze-resume`,
                {
                    resume_text: resumeText
                }
            );

            // Return combined results
            res.status(200).json({

                success: true,

                message: "Resume processed successfully!",

                resume: {
                    id: resume._id,
                    originalName: resume.originalName
                },

                extraction: extractionResponse.data,

                analysis: analysisResponse.data

            });

        } catch (error) {

            console.error(
                "Resume Processing Failed:",
                error.response?.data || error.message
            );

            res.status(500).json({
                success: false,
                message: "Unable to process resume."
            });

        }

    }
);
module.exports = router;