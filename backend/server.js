// ==========================================
// SAIRA BACKEND - DAY 15
// TASK 3: VARIABLES AND DATA TYPES
// ==========================================
const candidateName = "Zoya";
const cors = require("cors");
let candidateAge = 21;
// Candidate Information
const candidateSkills = [
    "Python",
    "Machine Learning",
    "JavaScript",
    "HTML",
    "CSS"
];

let interviewDifficulty = "Intermediate";

let interviewDuration = 20;

let totalQuestions = 5;

let isInterviewActive = false;


// ==========================================
// TASK 4: CANDIDATE INFORMATION MODULE
// ==========================================

// Function to display candidate information

function displayCandidateInformation() {

    console.log("\n========== SAIRA CANDIDATE PROFILE ==========");

    console.log("Candidate Name:", candidateName);

    console.log("Candidate Age:", candidateAge);

    console.log("Candidate Skills:", candidateSkills);

    console.log("Interview Difficulty:", interviewDifficulty);

    console.log("Interview Duration:", interviewDuration, "minutes");

    console.log("Total Questions:", totalQuestions);

    console.log("Interview Active:", isInterviewActive);

    console.log("=============================================");
}


// Function to display candidate skills

function displayCandidateSkills() {

    console.log("\n========== CANDIDATE SKILLS ==========");

    candidateSkills.forEach((skill, index) => {

        console.log(`${index + 1}. ${skill}`);

    });

    console.log("=====================================");
}


// Function to create interview configuration

function createInterviewConfiguration() {

    const interviewConfiguration = {

        candidate: candidateName,

        skills: candidateSkills,

        difficulty: interviewDifficulty,

        duration: interviewDuration,

        questions: totalQuestions,

        active: isInterviewActive

    };

    return interviewConfiguration;
}


// ==========================================
// EXECUTING SAIRA FUNCTIONS
// ==========================================

displayCandidateInformation();

displayCandidateSkills();

const interviewData = createInterviewConfiguration();

console.log("\n===== SAIRA INTERVIEW CONFIGURATION =====");

console.log(interviewData);

console.log("=========================================");
// ==========================================
// DAY 15 - TASK 5: INTERVIEW SETTINGS VALIDATION
// ==========================================

function validateInterviewSettings(settings) {

    console.log("\n===== SAIRA SETTINGS VALIDATION =====");

    if (!settings || typeof settings !== "object") {

        console.log("Invalid interview settings.");

        return false;
    }

    if (
        !["Beginner", "Intermediate", "Moderate"]
        .includes(settings.difficulty)
    ) {

        console.log("Invalid difficulty level.");

        return false;
    }

    if (![10, 20, 30].includes(settings.duration)) {

        console.log("Invalid interview duration.");

        return false;
    }

    if (
        !Number.isInteger(settings.totalQuestions) ||
        settings.totalQuestions <= 0
    ) {

        console.log("Invalid question count.");

        return false;
    }

    console.log("Interview settings are valid.");

    return true;
}


// ==========================================
// DAY 15 - TASK 6: TEST SETTINGS VALIDATION
// ==========================================

// Valid Interview Settings

const validSettings = {

    difficulty: "Intermediate",

    duration: 20,

    totalQuestions: 5

};


// Invalid Interview Settings

const invalidSettings = {

    difficulty: "Expert",

    duration: 45,

    totalQuestions: 0

};


// Validate both settings

console.log("\n===== VALID SETTINGS TEST =====");

const validResult = validateInterviewSettings(validSettings);

console.log("Validation Result:", validResult);


console.log("\n===== INVALID SETTINGS TEST =====");

const invalidResult = validateInterviewSettings(invalidSettings);

console.log("Validation Result:", invalidResult);
// ==========================================
// DAY 15 - TASK 7: SAIRA QUESTION BANK
// ==========================================

const questionBank = {

    Beginner: [

        "What is Python?",

        "What is a variable in programming?",

        "What is HTML used for?",

        "What is the difference between HTML and CSS?",

        "What is a function?"

    ],

    Intermediate: [

        "What is object-oriented programming?",

        "What is the difference between a list and a tuple?",

        "What is exception handling?",

        "What is the difference between SQL and MongoDB?",

        "What is the purpose of JavaScript functions?"

    ],

    Moderate: [

        "Explain inheritance and polymorphism.",

        "What is the difference between synchronous and asynchronous programming?",

        "How does machine learning work?",

        "Explain REST API architecture.",

        "What is the difference between authentication and authorization?"

    ]

};


// ==========================================
// DAY 15 - TASK 8: QUESTION SELECTION MODULE
// ==========================================

function generateInterviewQuestions(settings) {

    console.log("\n===== SAIRA QUESTION GENERATION =====");

    // Validate interview settings

    if (!validateInterviewSettings(settings)) {

        console.log("Cannot generate questions. Invalid settings.");

        return [];

    }

    // Select questions based on difficulty

    const availableQuestions = questionBank[settings.difficulty];

    // Check question availability

    if (settings.totalQuestions > availableQuestions.length) {

        console.log("Not enough questions available.");

        return [];

    }

    // Select required number of questions

    const selectedQuestions = availableQuestions.slice(
        0,
        settings.totalQuestions
    );

    console.log("Difficulty:", settings.difficulty);

    console.log("Total Questions:", selectedQuestions.length);

    console.log("\nGenerated Interview Questions:");

    selectedQuestions.forEach((question, index) => {

        console.log(`${index + 1}. ${question}`);

    });

    console.log("====================================");

    return selectedQuestions;

}


// ==========================================
// TEST SAIRA QUESTION GENERATION
// ==========================================

const generatedQuestions = generateInterviewQuestions(validSettings);

console.log("\nQuestions successfully generated:",
    generatedQuestions.length);
    // ==========================================
// DAY 15 - TASK 9: RANDOM QUESTION SELECTION
// ==========================================

function selectRandomQuestions(availableQuestions, totalQuestions) {

    // Create a copy so the original question bank is unchanged

    const shuffledQuestions = [...availableQuestions];

    // Shuffle questions using Fisher-Yates algorithm

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffledQuestions[i], shuffledQuestions[randomIndex]] =
            [shuffledQuestions[randomIndex], shuffledQuestions[i]];

    }

    // Return the required number of questions

    return shuffledQuestions.slice(0, totalQuestions);

}


// ==========================================
// DAY 15 - TASK 10: CREATE INTERVIEW SESSION
// ==========================================

function createInterviewSession(settings) {

    console.log("\n===== SAIRA INTERVIEW SESSION =====");

    // Validate settings

    if (!validateInterviewSettings(settings)) {

        console.log("Cannot create interview session.");

        return null;

    }

    // Get available questions

    const availableQuestions = questionBank[settings.difficulty];

    // Check question availability

    if (settings.totalQuestions > availableQuestions.length) {

        console.log("Not enough questions available.");

        return null;

    }

    // Generate random questions

    const selectedQuestions = selectRandomQuestions(
        availableQuestions,
        settings.totalQuestions
    );

    // Create interview session object

    const interviewSession = {

        candidate: candidateName,

        difficulty: settings.difficulty,

        duration: settings.duration,

        totalQuestions: selectedQuestions.length,

        questions: selectedQuestions,

        status: "Not Started",

        createdAt: new Date().toISOString()

    };

    // Display interview session

    console.log("Candidate:", interviewSession.candidate);

    console.log("Difficulty:", interviewSession.difficulty);

    console.log("Duration:", interviewSession.duration, "minutes");

    console.log("Total Questions:", interviewSession.totalQuestions);

    console.log("Status:", interviewSession.status);

    console.log("Created At:", interviewSession.createdAt);

    console.log("\nSelected Questions:");

    interviewSession.questions.forEach((question, index) => {

        console.log(`${index + 1}. ${question}`);

    });

    console.log("===================================");

    return interviewSession;

}


// ==========================================
// TEST INTERVIEW SESSION
// ==========================================

const sairaInterviewSession = createInterviewSession(validSettings);

console.log("\nInterview Session Created:",
    sairaInterviewSession !== null);
    // ==========================================
// DAY 15 - TASK 11: UPDATE SESSION STATUS
// ==========================================

function updateInterviewStatus(session, newStatus) {

    const allowedStatuses = [
        "Not Started",
        "In Progress",
        "Completed"
    ];

    if (!session) {

        console.log("Invalid interview session.");
        return false;

    }

    if (!allowedStatuses.includes(newStatus)) {

        console.log("Invalid interview status.");
        return false;

    }

    session.status = newStatus;

    console.log("\n===== INTERVIEW STATUS UPDATED =====");

    console.log("Candidate:", session.candidate);

    console.log("New Status:", session.status);

    console.log("====================================");

    return true;
}


// ==========================================
// DAY 15 - TASK 12: TRACK CANDIDATE ANSWERS
// ==========================================

function submitCandidateAnswer(session, questionNumber, answer) {

    if (!session) {

        console.log("Invalid interview session.");
        return false;

    }

    if (
        !Number.isInteger(questionNumber) ||
        questionNumber < 1 ||
        questionNumber > session.totalQuestions
    ) {

        console.log("Invalid question number.");
        return false;

    }

    if (typeof answer !== "string" || !answer.trim()) {

        console.log("Answer cannot be empty.");
        return false;

    }

    // Initialize answer storage if it doesn't exist

    if (!session.answers) {

        session.answers = [];

    }

    // Prevent duplicate submissions

    const alreadyAnswered = session.answers.some(
        item => item.questionNumber === questionNumber
    );

    if (alreadyAnswered) {

        console.log("This question has already been answered.");
        return false;

    }

    // Store candidate answer

    const answerRecord = {

        questionNumber: questionNumber,

        question: session.questions[questionNumber - 1],

        answer: answer.trim(),

        submitted: true,

        submittedAt: new Date().toISOString()

    };

    session.answers.push(answerRecord);

    console.log("\n===== ANSWER SUBMITTED =====");

    console.log("Question Number:", questionNumber);

    console.log("Question:", answerRecord.question);

    console.log("Candidate Answer:", answerRecord.answer);

    console.log("Submission Status:", answerRecord.submitted);

    console.log("============================");

    return true;
}


// ==========================================
// TEST TASKS 11 & 12
// ==========================================

// Start interview

updateInterviewStatus(
    sairaInterviewSession,
    "In Progress"
);

// Submit first answer

submitCandidateAnswer(
    sairaInterviewSession,
    1,
    "Object-oriented programming is a programming approach based on objects and classes."
);

// Display answer history

console.log("\n===== CANDIDATE ANSWER HISTORY =====");

console.log(sairaInterviewSession.answers);

console.log("===================================");

// Display current session status

console.log("\nCurrent Interview Status:",
    sairaInterviewSession.status);
    // ==========================================
// DAY 15 - TASK 13: TRACK INTERVIEW PROGRESS
// ==========================================

function trackInterviewProgress(session) {

    console.log("\n===== SAIRA INTERVIEW PROGRESS =====");

    if (!session) {
        console.log("Invalid interview session.");
        return;
    }

    const answeredQuestions = session.answers
        ? session.answers.length
        : 0;

    const totalQuestions = session.totalQuestions;

    const remainingQuestions = totalQuestions - answeredQuestions;

    const progressPercentage =
        (answeredQuestions / totalQuestions) * 100;

    console.log("Total Questions:", totalQuestions);

    console.log("Answered Questions:", answeredQuestions);

    console.log("Remaining Questions:", remainingQuestions);

    console.log("Progress:", progressPercentage.toFixed(2) + "%");

    console.log("====================================");
}


// ==========================================
// DAY 15 - TASK 14: COMPLETE INTERVIEW SESSION
// ==========================================

function completeInterviewSession(session) {

    console.log("\n===== SAIRA INTERVIEW COMPLETION =====");

    if (!session) {
        console.log("Invalid interview session.");
        return false;
    }

    const answeredQuestions = session.answers
        ? session.answers.length
        : 0;

    if (answeredQuestions !== session.totalQuestions) {

        console.log("Interview cannot be completed.");

        console.log(
            "Please answer all remaining questions."
        );

        return false;
    }

    session.status = "Completed";

    session.completedAt = new Date().toISOString();

    console.log("Candidate:", session.candidate);

    console.log("Interview Status:", session.status);

    console.log("Completed At:", session.completedAt);

    console.log("Interview completed successfully!");

    console.log("======================================");

    return true;
}


// ==========================================
// TEST TASKS 13 & 14
// ==========================================

trackInterviewProgress(sairaInterviewSession);

completeInterviewSession(sairaInterviewSession);
// ==========================================
// DAY 15 - TASK 15: INTERVIEW SUMMARY
// ==========================================

function displayInterviewSummary(session) {

    console.log("\n===== SAIRA INTERVIEW SUMMARY =====");

    if (!session) {
        console.log("Invalid interview session.");
        return;
    }

    console.log("Candidate:", session.candidate);
    console.log("Difficulty:", session.difficulty);
    console.log("Duration:", session.duration, "minutes");
    console.log("Session Status:", session.status);

    console.log("\nQuestions and Answers:");

    session.questions.forEach((question, index) => {

        const answerRecord = session.answers
            ? session.answers.find(
                answer => answer.questionNumber === index + 1
            )
            : undefined;

        console.log("\nQuestion", index + 1 + ":", question);

        console.log(
            "Answer:",
            answerRecord ? answerRecord.answer : "Not Answered"
        );

    });

    console.log("\n==================================");
}


// ==========================================
// DAY 15 - TASK 16: SESSION VALIDATION
// ==========================================

function validateInterviewSession(session) {

    console.log("\n===== SAIRA SESSION VALIDATION =====");

    if (!session || typeof session !== "object") {

        console.log("Invalid session object.");
        return false;

    }

    const requiredFields = [
        "candidate",
        "difficulty",
        "duration",
        "totalQuestions",
        "questions",
        "status"
    ];

    for (const field of requiredFields) {

        if (!(field in session)) {

            console.log("Missing field:", field);
            return false;

        }

    }

    if (
        typeof session.candidate !== "string" ||
        !session.candidate.trim()
    ) {

        console.log("Invalid candidate name.");
        return false;

    }

    if (
        !["Beginner", "Intermediate", "Moderate"]
        .includes(session.difficulty)
    ) {

        console.log("Invalid difficulty.");
        return false;

    }

    if (![10, 20, 30].includes(session.duration)) {

        console.log("Invalid duration.");
        return false;

    }

    if (
        !Number.isInteger(session.totalQuestions) ||
        session.totalQuestions <= 0 ||
        !Array.isArray(session.questions) ||
        session.questions.length !== session.totalQuestions
    ) {

        console.log("Invalid question data.");
        return false;

    }

    if (
        !["Not Started", "In Progress", "Completed"]
        .includes(session.status)
    ) {

        console.log("Invalid session status.");
        return false;

    }

    if (session.answers !== undefined) {

        if (!Array.isArray(session.answers)) {

            console.log("Invalid answer history.");
            return false;

        }

        const answeredNumbers = new Set();

        for (const record of session.answers) {

            if (
                !record ||
                !Number.isInteger(record.questionNumber) ||
                record.questionNumber < 1 ||
                record.questionNumber > session.totalQuestions ||
                typeof record.answer !== "string" ||
                !record.answer.trim() ||
                record.submitted !== true ||
                record.question !== session.questions[record.questionNumber - 1] ||
                answeredNumbers.has(record.questionNumber)
            ) {

                console.log("Invalid answer record.");
                return false;

            }

            answeredNumbers.add(record.questionNumber);

        }

    }

    console.log("Interview session is valid.");

    console.log("====================================");

    return true;
}


// ==========================================
// TEST TASKS 15 & 16
// ==========================================

displayInterviewSummary(sairaInterviewSession);

const sessionValidationResult =
    validateInterviewSession(sairaInterviewSession);

console.log("Session Validation Result:", sessionValidationResult);
// ==========================================
// DAY 16 - TASK 2: CREATE EXPRESS SERVER
// ==========================================
// Load environment variables
require("dotenv").config();

const express = require("express");
const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());
// SAIRA Python AI Service Routes
app.use("/api/ai", require("./routes/aiRoutes"));
// MongoDB connection function
const connectDB = require("./config/db");
// Import Mongoose Models
const Candidate = require("./models/Candidate");
const Interview = require("./models/Interview");
// Day 19 - User Model
const User = require("./models/User");
// Day 19 - JWT Authentication
const jwt = require("jsonwebtoken");
const authMiddleware = require("./middleware/authMiddleware");
const Resume = require("./models/Resume");
const uploadResume = require("./middleware/uploadMiddleware");
const fs = require("fs/promises");
app.use(express.json());
// Define server port
const PORT = process.env.PORT || 5000;
// SAIRA CANDIDATE DATABASE (TEMPORARY)

let candidateRecords = [
    {
        id: 1,
        name: "Zoya",
        email: "zoya@example.com",
        skills: ["Python", "Machine Learning"]
    },
    {
        id: 2,
        name: "Sarah",
        email: "sarah@example.com",
        skills: ["Java", "SQL"]
    }
];
// DAY 17 - INTERVIEW RECORD STORAGE

let interviewRecords = [];

let nextInterviewId = 1;
// ==========================================
// DAY 16 - TASK 11: CUSTOM MIDDLEWARE
// ==========================================

function sairaMiddleware(req, res, next) {

    console.log("\n===== SAIRA MIDDLEWARE =====");

    console.log("Request Method:", req.method);

    console.log("Request URL:", req.url);

    console.log("Request received successfully.");

    console.log("============================");

    next();

}

// Apply middleware to all routes
app.use(sairaMiddleware);
// ==========================================
// DAY 16 - TASK 12: API REQUEST LOGGER
// ==========================================

function requestLogger(req, res, next) {

    const requestTime = new Date().toLocaleString();

    console.log("\n===== API REQUEST LOG =====");
    console.log("Time:", requestTime);
    console.log("Method:", req.method);
    console.log("Endpoint:", req.originalUrl);
    console.log("===========================");

    next();
}

app.use(requestLogger);
// Create basic home route
app.get("/", (req, res) => {

    res.send("Welcome to SAIRA Backend!");

});


// ==========================================
// DAY 16 - TASK 3: MULTIPLE GET ROUTES
// ==========================================

// About route
app.get("/about", (req, res) => {

    res.send("SAIRA - Smart AI Interviewer System");

});


// Status route
app.get("/status", (req, res) => {

    res.send("SAIRA Backend is Active!");

});


// Features route
app.get("/features", (req, res) => {

    res.json({

        features: [
            "Resume Analysis",
            "AI Interview Questions",
            "Answer Evaluation",
            "Performance Reports",
            "Interview History"
        ]

    });

});
// ==========================================
// DAY 16 - TASK 4: JSON RESPONSE
// ==========================================

app.get("/candidate", (req, res) => {

    const candidate = {

        name: "Zoya",

        skills: [
            "Python",
            "Machine Learning",
            "JavaScript"
        ],

        difficulty: "Intermediate",

        interviewDuration: 20,

        totalQuestions: 5

    };

    res.json(candidate);

});
// ==========================================
// DAY 16 - TASK 5: QUERY PARAMETERS
// ==========================================

app.get("/greet", (req, res) => {

    const candidateName = req.query.name;

    if (!candidateName) {

        return res.status(400).json({

            message: "Please provide a candidate name."

        });

    }

    res.json({

        message: "Welcome to SAIRA, " + candidateName + "!"

    });

});
// ==========================================
// DAY 16 - TASK 8: RECEIVE JSON DATA
// ==========================================

app.post("/register", (req, res) => {

    const candidate = req.body;

    console.log("\n===== NEW CANDIDATE REGISTRATION =====");

    console.log("Name:", candidate.name);

    console.log("Email:", candidate.email);

    console.log("Skills:", candidate.skills);

    res.status(201).json({

        message: "Candidate registered successfully!",

        candidate: candidate

    });

});
// ==========================================
// DAY 16 - TASK 9: CANDIDATE DATA VALIDATION
// ==========================================

app.post("/validate-candidate", (req, res) => {

    const { name, email, skills } = req.body;

    // Check candidate name
    if (!name || typeof name !== "string" || !name.trim()) {

        return res.status(400).json({
            success: false,
            message: "Candidate name is required."
        });

    }

    // Check email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (typeof email !== "string" || !emailPattern.test(email)) {

        return res.status(400).json({
            success: false,
            message: "Please provide a valid email address."
        });

    }

    // Check skills
    if (
        !Array.isArray(skills) ||
        skills.length === 0 ||
        !skills.every(skill =>
            typeof skill === "string" && skill.trim().length > 0
        )
    ) {

        return res.status(400).json({
            success: false,
            message: "At least one valid skill is required."
        });

    }

    res.status(200).json({

        success: true,

        message: "Candidate information is valid!",

        candidate: {
            name: name.trim(),
            email: email,
            skills: skills
        }

    });

});
// ==========================================
// DAY 16 - TASK 10: API ERROR HANDLING
// ==========================================

app.post("/create-interview", (req, res) => {

    try {

        const { candidateName, difficulty, duration } = req.body;

        if (!candidateName || typeof candidateName !== "string" || !candidateName.trim()) {

            return res.status(400).json({
                success: false,
                message: "Candidate name is required."
            });

        }

        if (
            !["Beginner", "Intermediate", "Moderate"]
            .includes(difficulty)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid interview difficulty."
            });

        }

        if (![10, 20, 30].includes(duration)) {

            return res.status(400).json({
                success: false,
                message: "Invalid interview duration."
            });

        }

        res.status(201).json({

            success: true,

            message: "Interview created successfully!",

            interview: {
                candidateName: candidateName.trim(),
                difficulty: difficulty,
                duration: duration,
                status: "Not Started"
            }

        });

    } catch (error) {

        console.error("Interview Creation Error:", error.message);

        res.status(500).json({

            success: false,

            message: "An internal server error occurred."

        });

    }

});
// Start Express server
// ==========================================
// TEST CENTRALIZED ERROR HANDLING
// ==========================================

app.get("/test-error", (req, res, next) => {

    const error = new Error("This is a sample SAIRA error.");

    next(error);

});
// ==========================================
// DAY 16 - TASK 15: SAIRA HEALTH CHECK API
// ==========================================

app.get("/api/health", (req, res) => {

    res.status(200).json({

        success: true,

        application: "SAIRA",

        status: "Healthy",

        message: "SAIRA Backend is running successfully!",

        uptime: process.uptime(),

        timestamp: new Date().toISOString()

    });

});
// ======================================
// DAY 17 - CANDIDATE REST API
// ======================================


// TASK 3: GET ALL CANDIDATES

app.get("/api/candidates", (req, res) => {

    res.status(200).json({
        success: true,
        totalCandidates: candidateRecords.length,
        candidates: candidateRecords
    });

});


// TASK 4: POST - CREATE CANDIDATE

app.post("/api/candidates", (req, res) => {

    const { name, email, skills } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Candidate name is required."
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (typeof email !== "string" || !emailPattern.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email."
        });
    }

    if (
        !Array.isArray(skills) ||
        skills.length === 0 ||
        !skills.every(skill =>
            typeof skill === "string" && skill.trim().length > 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "At least one valid skill is required."
        });
    }

    const newCandidate = {
        id: candidateRecords.length + 1,
        name: name.trim(),
        email: email,
        skills: skills
    };

    candidateRecords.push(newCandidate);

    res.status(201).json({
        success: true,
        message: "Candidate registered successfully!",
        candidate: newCandidate
    });

});


// TASK 5: PUT - UPDATE COMPLETE CANDIDATE

app.put("/api/candidates/:id", (req, res) => {

    const candidateId = Number(req.params.id);

    if (!Number.isInteger(candidateId) || candidateId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid candidate ID."
        });
    }

    const candidate = candidateRecords.find(
        item => item.id === candidateId
    );

    if (!candidate) {
        return res.status(404).json({
            success: false,
            message: "Candidate not found."
        });
    }

    const { name, email, skills } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Candidate name is required."
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (typeof email !== "string" || !emailPattern.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email."
        });
    }

    if (
        !Array.isArray(skills) ||
        skills.length === 0 ||
        !skills.every(skill =>
            typeof skill === "string" && skill.trim().length > 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "At least one valid skill is required."
        });
    }

    candidate.name = name.trim();
    candidate.email = email;
    candidate.skills = skills;

    res.status(200).json({
        success: true,
        message: "Candidate information updated successfully!",
        candidate: candidate
    });

});


// TASK 6: PATCH - UPDATE SELECTED FIELDS

app.patch("/api/candidates/:id", (req, res) => {

    const candidateId = Number(req.params.id);

    if (!Number.isInteger(candidateId) || candidateId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid candidate ID."
        });
    }

    const candidate = candidateRecords.find(
        item => item.id === candidateId
    );

    if (!candidate) {
        return res.status(404).json({
            success: false,
            message: "Candidate not found."
        });
    }

    const updates = req.body;

    const allowedFields = ["name", "email", "skills"];
    const receivedFields = Object.keys(updates);

    if (receivedFields.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide at least one field to update."
        });
    }

    const invalidFields = receivedFields.filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid fields provided.",
            invalidFields
        });
    }

    if (
        "name" in updates &&
        (typeof updates.name !== "string" || !updates.name.trim())
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid candidate name."
        });
    }

    if ("email" in updates) {

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof updates.email !== "string" ||
            !emailPattern.test(updates.email)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address."
            });
        }

    }

    if (
        "skills" in updates &&
        (
            !Array.isArray(updates.skills) ||
            updates.skills.length === 0 ||
            !updates.skills.every(skill =>
                typeof skill === "string" && skill.trim().length > 0
            )
        )
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid skills."
        });
    }

    if ("name" in updates) {
        candidate.name = updates.name.trim();
    }

    if ("email" in updates) {
        candidate.email = updates.email;
    }

    if ("skills" in updates) {
        candidate.skills = updates.skills;
    }

    res.status(200).json({
        success: true,
        message: "Selected candidate information updated!",
        candidate
    });

});

// ==========================================
// DAY 17 - TASK 7: DELETE CANDIDATE
// ==========================================

app.delete("/api/candidates/:id", (req, res) => {

    const candidateId = Number(req.params.id);

    if (!Number.isInteger(candidateId) || candidateId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid candidate ID."
        });
    }

    const candidateIndex = candidateRecords.findIndex(
        item => item.id === candidateId
    );

    if (candidateIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Candidate not found."
        });
    }

    const deletedCandidate = candidateRecords.splice(
        candidateIndex, 1
    )[0];

    res.status(200).json({
        success: true,
        message: "Candidate deleted successfully!",
        deletedCandidate
    });

});


// ==========================================
// DAY 17 - TASK 9: GET ALL INTERVIEWS
// ==========================================

app.get("/api/interviews", (req, res) => {

    res.status(200).json({
        success: true,
        totalInterviews: interviewRecords.length,
        interviews: interviewRecords
    });

});


// ==========================================
// DAY 17 - TASK 10: CREATE INTERVIEW
// ==========================================

app.post("/api/interviews", (req, res) => {

    const { candidateName, difficulty, duration } = req.body;

    if (
        typeof candidateName !== "string" ||
        !candidateName.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Candidate name is required."
        });
    }

    const validDifficulties = [
        "Beginner",
        "Intermediate",
        "Moderate"
    ];

    if (!validDifficulties.includes(difficulty)) {
        return res.status(400).json({
            success: false,
            message: "Invalid difficulty level."
        });
    }

    const validDurations = [10, 20, 30];

    if (!validDurations.includes(Number(duration))) {
        return res.status(400).json({
            success: false,
            message: "Duration must be 10, 20, or 30 minutes."
        });
    }

    const newInterview = {
        id: nextInterviewId++,
        candidateName: candidateName.trim(),
        difficulty,
        duration: Number(duration),
        status: "Scheduled",
        createdAt: new Date()
    };

    interviewRecords.push(newInterview);

    res.status(201).json({
        success: true,
        message: "Interview created successfully!",
        interview: newInterview
    });

});


// ==========================================
// DAY 17 - TASK 11: GET INTERVIEW BY ID
// ==========================================

app.get("/api/interviews/:id", (req, res) => {

    const interviewId = Number(req.params.id);

    const interview = interviewRecords.find(
        record => record.id === interviewId
    );

    if (!interview) {
        return res.status(404).json({
            success: false,
            message: "Interview not found."
        });
    }

    res.status(200).json({
        success: true,
        interview
    });

});


// ==========================================
// DAY 17 - TASK 12: UPDATE INTERVIEW STATUS
// ==========================================

app.patch("/api/interviews/:id/status", (req, res) => {

    const interviewId = Number(req.params.id);

    const { status } = req.body;

    const interview = interviewRecords.find(
        record => record.id === interviewId
    );

    if (!interview) {
        return res.status(404).json({
            success: false,
            message: "Interview not found."
        });
    }

    const validStatuses = [
        "Scheduled",
        "In Progress",
        "Completed",
        "Cancelled"
    ];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid interview status."
        });
    }

    interview.status = status;

    res.status(200).json({
        success: true,
        message: "Interview status updated successfully!",
        interview
    });

});


// ==========================================
// DAY 16 - EXISTING INTERVIEW ROUTE
// ==========================================

app.get("/interview/:candidateName", (req, res) => {

    const candidateName = req.params.candidateName;

    res.json({
        message: "Interview session created successfully!",
        candidate: candidateName,
        status: "Not Started",
        difficulty: "Intermediate",
        duration: 20
    });

});
// ==========================================
// DAY 17 - TASK 13: STANDARD API RESPONSES
// ==========================================

function sendSuccess(res, statusCode, message, data = null) {
    return res.status(statusCode).json({
        success: true,
        message: message,
        data: data
    });
}

function sendError(res, statusCode, message, details = null) {
    const response = {
        success: false,
        message: message
    };

    if (details !== null) {
        response.details = details;
    }

    return res.status(statusCode).json(response);
}


// ==========================================
// DAY 17 - TASK 14: API ERROR HANDLING
// ==========================================

// Successful response demonstration
app.get("/api/day17/response-demo", (req, res) => {

    const sampleData = {
        project: "SAIRA",
        feature: "Standard API Response",
        status: "Working"
    };

    return sendSuccess(
        res,
        200,
        "Standard API response is working!",
        sampleData
    );
});


// Error response demonstration
app.get("/api/day17/error-demo", (req, res) => {

    return sendError(
        res,
        400,
        "This is a demonstration of API error handling.",
        "Bad Request"
    );
});


// Candidate validation demonstration
app.post("/api/day17/validate-demo", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return sendError(
            res,
            400,
            "Candidate name and email are required!"
        );
    }

    return sendSuccess(
        res,
        200,
        "Candidate validation successful!",
        {
            name: name,
            email: email
        }
    );
});


// ==========================================
// END OF DAY 17 TASKS 13 AND 14
// ==========================================
// ==========================================
// DAY 18 - TASK 9 & 10
// MONGODB CANDIDATE OPERATIONS
// ==========================================

// SAVE CANDIDATE TO MONGODB
app.post("/api/db/candidates", async (req, res, next) => {
    try {
        const { name, email, skills } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required."
            });
        }

        const candidate = await Candidate.create({
            name,
            email,
            skills: skills || []
        });

        res.status(201).json({
            success: true,
            message: "Candidate saved to MongoDB!",
            candidate
        });

    } catch (error) {
        next(error);
    }
});


// RETRIEVE CANDIDATES FROM MONGODB
app.get("/api/db/candidates", async (req, res, next) => {
    try {
        const candidates = await Candidate.find();

        res.status(200).json({
            success: true,
            total: candidates.length,
            candidates
        });

    } catch (error) {
        next(error);
    }
});
// ==========================================
// DAY 18 - TASK 11 & 12
// MONGODB INTERVIEW OPERATIONS
// ==========================================

// SAVE INTERVIEW TO MONGODB
app.post("/api/db/interviews", async (req, res, next) => {
    try {
        const {
            candidateName,
            difficulty,
            duration
        } = req.body;

        if (!candidateName || !difficulty || !duration) {
            return res.status(400).json({
                success: false,
                message: "All interview fields are required."
            });
        }
        // Validate difficulty
if (!["Beginner", "Intermediate", "Moderate"].includes(difficulty)) {
    return res.status(400).json({
        success: false,
        message: "Invalid difficulty. Choose Beginner, Intermediate or Moderate."
    });
}

// Validate duration
if (![10, 20, 30].includes(Number(duration))) {
    return res.status(400).json({
        success: false,
        message: "Invalid duration. Choose 10, 20 or 30 minutes."
    });
}

// Validate total questions
if (
    totalQuestions !== undefined &&
    (!Number.isInteger(Number(totalQuestions)) ||
     Number(totalQuestions) < 1)
) {
    return res.status(400).json({
        success: false,
        message: "Total questions must be a positive integer."
    });
}
        // Validate difficulty
if (!["Beginner", "Intermediate", "Moderate"].includes(difficulty)) {
    return res.status(400).json({
        success: false,
        message: "Invalid difficulty. Choose Beginner, Intermediate or Moderate."
    });
}

// Validate duration
if (![10, 20, 30].includes(Number(duration))) {
    return res.status(400).json({
        success: false,
        message: "Invalid duration. Choose 10, 20 or 30 minutes."
    });
}

// Validate total questions
if (
    totalQuestions !== undefined &&
    (!Number.isInteger(Number(totalQuestions)) ||
     Number(totalQuestions) < 1)
) {
    return res.status(400).json({
        success: false,
        message: "Total questions must be a positive integer."
    });
}
// Validate difficulty
if (!["Beginner", "Intermediate", "Moderate"].includes(difficulty)) {
    return res.status(400).json({
        success: false,
        message: "Invalid difficulty. Choose Beginner, Intermediate or Moderate."
    });
}

// Validate duration
if (![10, 20, 30].includes(Number(duration))) {
    return res.status(400).json({
        success: false,
        message: "Invalid duration. Choose 10, 20 or 30 minutes."
    });
}

// Validate total questions
if (
    totalQuestions !== undefined &&
    (!Number.isInteger(Number(totalQuestions)) ||
     Number(totalQuestions) < 1)
) {
    return res.status(400).json({
        success: false,
        message: "Total questions must be a positive integer."
    });
}
        const interview = await Interview.create({
            candidateName,
            difficulty,
            duration
        });

        res.status(201).json({
            success: true,
            message: "Interview saved to MongoDB!",
            interview
        });

    } catch (error) {
        next(error);
    }
});


// RETRIEVE INTERVIEWS FROM MONGODB
app.get("/api/db/interviews", async (req, res, next) => {
    try {
        const interviews = await Interview.find();

        res.status(200).json({
            success: true,
            total: interviews.length,
            interviews
        });

    } catch (error) {
        next(error);
    }
});
// ==========================================
// DAY 19 - TASK 3 & 4
// USER REGISTRATION API
// ==========================================

app.post("/api/auth/register", async (req, res, next) => {

    try {

        const { name, email, password } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required."
            });
        }

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        // Validate password length
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters."
            });
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered."
            });
        }

        // Create new user
        // User Model middleware automatically hashes password
        const user = await User.create({
            name,
            email,
            password
        });

        // Return safe user information
        res.status(201).json({
            success: true,
            message: "User registered successfully!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt
            }
        });

    } catch (error) {

        next(error);

    }

});
// ==========================================
// DAY 19 - TASK 5
// USER LOGIN API
// ==========================================

app.post("/api/auth/login", async (req, res, next) => {

    try {

        const { email, password } = req.body;

        // Validate fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        // Find user
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Compare password
        const isPasswordValid =
            await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Successful login
       // Generate JWT token
const token = jwt.sign(
    {
        userId: user._id
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
);

// Successful login response
res.status(200).json({
    success: true,
    message: "Login successful!",
    token,
    user: {
        id: user._id,
        name: user.name,
        email: user.email
    }
});

    } catch (error) {

        next(error);

    }

});
// ==========================================
// DAY 19 - TASK 7 & 8
// PROTECTED USER PROFILE API
// ==========================================

app.get("/api/auth/profile", authMiddleware, async (req, res, next) => {

    try {

        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Protected profile accessed successfully!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        next(error);

    }

});
// ==========================================
// DAY 27 - TASK 3
// PROTECTED USER INTERVIEW HISTORY API
// ==========================================

app.get("/api/auth/interviews", authMiddleware, async (req, res, next) => {

    try {

        // Find interviews belonging to logged-in user
        const interviews = await Interview.find({
            user: req.user.userId,
            status: "Completed"
        }).sort({ completedAt: -1 });

        res.status(200).json({

            success: true,

            total: interviews.length,

            interviews

        });

    } catch (error) {

        next(error);

    }

});
// ==========================================
// DAY 20 - TASK 4
// SAIRA RESUME UPLOAD API
// ==========================================

app.post(
    "/api/resume/upload",
    authMiddleware,
    uploadResume.single("resume"),
    async (req, res, next) => {

        try {

            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Please upload a PDF resume."
                });
            }

            const resume = await Resume.create({
                user: req.user.userId,
                originalName: req.file.originalname,
                fileName: req.file.filename,
                filePath: req.file.path,
                fileSize: req.file.size,
                mimeType: req.file.mimetype
            });

            res.status(201).json({
                success: true,
                message: "Resume uploaded successfully!",
                resume: {
                    id: resume._id,
                    originalName: resume.originalName,
                    fileName: resume.fileName,
                    fileSize: resume.fileSize,
                    mimeType: resume.mimeType,
                    uploadedAt: resume.createdAt
                }
            });

        } catch (error) {
            next(error);
        }

    }
);
// ==========================================
// DAY 20 - TASK 5
// SAIRA USER RESUME RETRIEVAL API
// ==========================================

app.get(
    "/api/resume/my-resumes",
    authMiddleware,
    async (req, res, next) => {

        try {

            const resumes = await Resume.find({
                user: req.user.userId
            }).sort({
                createdAt: -1
            });

            res.status(200).json({

                success: true,

                message: "User resumes retrieved successfully!",

                totalResumes: resumes.length,

                resumes: resumes.map(resume => ({

                    id: resume._id,
                    originalName: resume.originalName,
                    fileName: resume.fileName,
                    fileSize: resume.fileSize,
                    mimeType: resume.mimeType,
                    uploadedAt: resume.createdAt

                }))

            });

        } catch (error) {

            next(error);

        }

    }
);
// ==========================================
// DAY 20 - TASK 7
// GET RESUME BY ID
// ==========================================

app.get(
    "/api/resume/:resumeId",
    authMiddleware,
    async (req, res, next) => {

        try {

            const resumeId = req.params.resumeId;

            // Validate MongoDB ID
            if (!/^[0-9a-fA-F]{24}$/.test(resumeId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid resume ID."
                });
            }

            // Find resume belonging to logged-in user
            const resume = await Resume.findOne({
                _id: resumeId,
                user: req.user.userId
            });

            if (!resume) {
                return res.status(404).json({
                    success: false,
                    message: "Resume not found."
                });
            }

            // Send resume details
            res.status(200).json({
                success: true,
                message: "Resume retrieved successfully!",
                resume: {
                    id: resume._id,
                    originalName: resume.originalName,
                    fileName: resume.fileName,
                    fileSize: resume.fileSize,
                    mimeType: resume.mimeType,
                    uploadedAt: resume.createdAt
                }
            });

        } catch (error) {

            next(error);

        }

    }
);
// ==========================================
// DAY 20 - TASK 8
// DELETE RESUME
// ==========================================

app.delete(
    "/api/resume/:resumeId",
    authMiddleware,
    async (req, res, next) => {

        try {

            const resumeId = req.params.resumeId;

            // Validate MongoDB ID
            if (!/^[0-9a-fA-F]{24}$/.test(resumeId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid resume ID."
                });
            }

            // Find resume belonging to logged-in user
            const resume = await Resume.findOne({
                _id: resumeId,
                user: req.user.userId
            });

            if (!resume) {
                return res.status(404).json({
                    success: false,
                    message: "Resume not found."
                });
            }

            // Delete physical PDF file
            try {

                await fs.unlink(resume.filePath);

            } catch (fileError) {

                if (fileError.code !== "ENOENT") {
                    throw fileError;
                }

            }

            // Delete resume record from MongoDB
            await Resume.deleteOne({
                _id: resume._id,
                user: req.user.userId
            });

            res.status(200).json({
                success: true,
                message: "Resume deleted successfully!"
            });

        } catch (error) {

            next(error);

        }

    }
);
// ==========================================
// DAY 21 - TASK 3: CREATE INTERVIEW API
// ==========================================

app.post(
    "/api/user/interviews",
    authMiddleware,
    async (req, res, next) => {
        try {
            const {
                candidateName,
                difficulty,
                duration,
                totalQuestions,
                resumeId
            } = req.body;

            // Validate required fields
            if (!candidateName || !difficulty || !duration) {
                return res.status(400).json({
                    success: false,
                    message: "Candidate name, difficulty and duration are required."
                });
            }
// Validate difficulty
if (!["Beginner", "Intermediate", "Moderate"].includes(difficulty)) {
    return res.status(400).json({
        success: false,
        message: "Invalid difficulty. Choose Beginner, Intermediate or Moderate."
    });
}

// Validate duration
if (![10, 20, 30].includes(Number(duration))) {
    return res.status(400).json({
        success: false,
        message: "Invalid duration. Choose 10, 20 or 30 minutes."
    });
}

// Validate total questions
if (
    totalQuestions !== undefined &&
    (!Number.isInteger(Number(totalQuestions)) ||
     Number(totalQuestions) < 1)
) {
    return res.status(400).json({
        success: false,
        message: "Total questions must be a positive integer."
    });
}
            // Validate resume ownership
            if (resumeId) {
                const resume = await Resume.findOne({
                    _id: resumeId,
                    user: req.user.userId
                });

                if (!resume) {
                    return res.status(404).json({
                        success: false,
                        message: "Resume not found."
                    });
                }
            }

            // Save interview in MongoDB
            const interview = await Interview.create({
                user: req.user.userId,
                resume: resumeId || undefined,
                candidateName,
                difficulty,
                duration,
                totalQuestions: totalQuestions || 5,
                status: "Scheduled"
            });

            res.status(201).json({
                success: true,
                message: "Interview created successfully!",

                interview: {
                    id: interview._id,
                    candidateName: interview.candidateName,
                    difficulty: interview.difficulty,
                    duration: interview.duration,
                    totalQuestions: interview.totalQuestions,
                    status: interview.status,
                    createdAt: interview.createdAt
                }
            });

        } catch (error) {
            next(error);
        }
    }
);
// ==========================================
// DAY 21 - TASK 4: GET MY INTERVIEWS API
// ==========================================

app.get(
    "/api/user/interviews",
    authMiddleware,
    async (req, res, next) => {
        try {

            // Retrieve only the logged-in user's interviews
            const interviews = await Interview.find({
                user: req.user.userId
            })
            .populate("resume", "originalName fileName")
            .sort({ createdAt: -1 });

            res.status(200).json({
                success: true,
                message: "User interviews retrieved successfully!",

                totalInterviews: interviews.length,

                interviews: interviews.map(interview => ({
                    id: interview._id,
                    candidateName: interview.candidateName,
                    difficulty: interview.difficulty,
                    duration: interview.duration,
                    totalQuestions: interview.totalQuestions,
                    status: interview.status,
                    overallScore: interview.overallScore,
                    performance: interview.performance,
                    resume: interview.resume,
                    createdAt: interview.createdAt
                }))
            });

        } catch (error) {
            next(error);
        }
    }
);
// DAY 21 - TASK 5: GET INTERVIEW BY ID

app.get(
    "/api/user/interviews/:interviewId",
    authMiddleware,
    async (req, res, next) => {
        try {
            const { interviewId } = req.params;

            // Validate interview ID
            if (!/^[0-9a-fA-F]{24}$/.test(interviewId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid interview ID."
                });
            }

            // Find interview belonging to logged-in user
            const interview = await Interview.findOne({
                _id: interviewId,
                user: req.user.userId
            }).populate("resume", "originalName fileName");

            if (!interview) {
                return res.status(404).json({
                    success: false,
                    message: "Interview not found."
                });
            }

            res.status(200).json({
                success: true,
                message: "Interview retrieved successfully!",
                interview
            });

        } catch (error) {
            next(error);
        }
    }
);
// DAY 21 - TASK 6: UPDATE INTERVIEW STATUS

app.patch(
    "/api/user/interviews/:interviewId/status",
    authMiddleware,
    async (req, res, next) => {
        try {
            const { interviewId } = req.params;
            const { status } = req.body;

            // Validate interview ID
            if (!/^[0-9a-fA-F]{24}$/.test(interviewId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid interview ID."
                });
            }

            // Validate status
            const allowedStatuses = [
                "Scheduled",
                "In Progress",
                "Completed",
                "Cancelled"
            ];

            if (!allowedStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid interview status."
                });
            }

            // Update interview belonging to logged-in user
            const interview = await Interview.findOneAndUpdate(
                {
                    _id: interviewId,
                    user: req.user.userId
                },
                {
                    status: status
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            if (!interview) {
                return res.status(404).json({
                    success: false,
                    message: "Interview not found."
                });
            }

            res.status(200).json({
                success: true,
                message: "Interview status updated successfully!",
                interview: {
                    id: interview._id,
                    candidateName: interview.candidateName,
                    status: interview.status
                }
            });

        } catch (error) {
            next(error);
        }
    }
);
// ==========================================
// DAY 21 - TASK 7: SAVE INTERVIEW ANSWERS
// ==========================================

app.patch(
    "/api/user/interviews/:interviewId/answers",
    authMiddleware,
    async (req, res, next) => {
        try {
            const { interviewId } = req.params;
            const { questions } = req.body;

            // Validate interview ID
            if (!/^[0-9a-fA-F]{24}$/.test(interviewId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid interview ID."
                });
            }

            // Validate questions
            if (!Array.isArray(questions) || questions.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide interview questions."
                });
            }

            // Validate each question
            for (const question of questions) {
                if (
                    !question.questionText ||
                    typeof question.questionText !== "string" ||
                    typeof question.answer !== "string" ||
                    !Number.isFinite(question.score) ||
                    question.score < 0 ||
                    question.score > 100 ||
                    typeof question.feedback !== "string"
                ) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid question, answer, score or feedback."
                    });
                }
            }

            // Find interview belonging to logged-in user
            const interview = await Interview.findOne({
                _id: interviewId,
                user: req.user.userId
            });

            if (!interview) {
                return res.status(404).json({
                    success: false,
                    message: "Interview not found."
                });
            }

            // Save questions and answers
            interview.questions = questions;

            await interview.save();

            res.status(200).json({
                success: true,
                message: "Interview answers saved successfully!",
                totalQuestions: interview.questions.length,
                questions: interview.questions
            });

        } catch (error) {
            next(error);
        }
    }
);
// ==========================================
// DAY 21 - TASK 8: COMPLETE INTERVIEW
// ==========================================

app.patch(
    "/api/user/interviews/:interviewId/complete",
    authMiddleware,
    async (req, res, next) => {
        try {
            const { interviewId } = req.params;

            const {
                overallScore,
                performance,
                strengths,
                improvements,
                suggestions
            } = req.body;

            // Validate interview ID
            if (!/^[0-9a-fA-F]{24}$/.test(interviewId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid interview ID."
                });
            }

            // Validate overall score
            if (
                typeof overallScore !== "number" ||
                !Number.isFinite(overallScore) ||
                overallScore < 0 ||
                overallScore > 100
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Overall score must be between 0 and 100."
                });
            }

            // Validate performance
            const allowedPerformance = [
                "Excellent",
                "Good",
                "Average",
                "Needs Improvement"
            ];

            if (!allowedPerformance.includes(performance)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid performance level."
                });
            }

            // Validate feedback arrays
            if (
                !Array.isArray(strengths) ||
                !Array.isArray(improvements) ||
                !Array.isArray(suggestions)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Strengths, improvements and suggestions must be arrays."
                });
            }

            // Find interview belonging to logged-in user
            const interview = await Interview.findOne({
                _id: interviewId,
                user: req.user.userId
            });

            if (!interview) {
                return res.status(404).json({
                    success: false,
                    message: "Interview not found."
                });
            }

            // Save final interview results
            interview.overallScore = overallScore;
            interview.performance = performance;
            interview.strengths = strengths;
            interview.improvements = improvements;
            interview.suggestions = suggestions;
            interview.status = "Completed";
            interview.completedAt = new Date();

            await interview.save();

            res.status(200).json({
                success: true,
                message: "Interview completed successfully!",
                interview: {
                    id: interview._id,
                    candidateName: interview.candidateName,
                    overallScore: interview.overallScore,
                    performance: interview.performance,
                    strengths: interview.strengths,
                    improvements: interview.improvements,
                    suggestions: interview.suggestions,
                    status: interview.status,
                    completedAt: interview.completedAt
                }
            });

        } catch (error) {
            next(error);
        }
    }
);
// ==========================================
// DAY 16 - TASK 13: CUSTOM 404 HANDLER
// ==========================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "SAIRA API route not found.",

        requestedURL: req.originalUrl

    });

});
// ==========================================
// DAY 16 - TASK 14: CENTRALIZED ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {

    console.error("\n===== SAIRA SERVER ERROR =====");

    console.error("Error:", err.message);

    console.error("==============================");

    res.status(500).json({

        success: false,

        message: "Something went wrong in SAIRA server."

    });

});
// ==========================================
// START SAIRA SERVER AFTER DATABASE CONNECTS
// ==========================================

connectDB().then(() => {

    app.listen(PORT, () => {

        console.log("===== SAIRA EXPRESS SERVER =====");
        console.log("SAIRA Backend is running!");
        console.log("Server URL: http://localhost:" + PORT);
        console.log("Express server started successfully!");
        console.log("================================");

    });

});