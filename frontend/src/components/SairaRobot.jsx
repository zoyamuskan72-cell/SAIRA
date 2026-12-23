import { useState, useEffect, useRef } from "react";
import "./SairaRobot.css";
import API_BASE_URL from "../api";
function SairaRobot({
    questions = [],
    resumeId,
    difficulty = "Beginner",
    duration = "10"
}) {
    const [isListening, setIsListening] = useState(false);
    const [userSpeech, setUserSpeech] = useState("");
    const [robotReply, setRobotReply] = useState("");

    // Interview states
    const [isInterviewMode, setIsInterviewMode] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [isEvaluating, setIsEvaluating] = useState(false);
    const [interviewResult, setInterviewResult] = useState(null);

    // Interview timer
    const [timeLeft, setTimeLeft] = useState(Number(duration) * 60);
    const timeUpHandled = useRef(false);
    const submissionStarted = useRef(false);

    // Prepare interview questions
    const interviewQuestions = questions.map(question =>
        typeof question === "string"
            ? {
                question: question,
                expected_answer: "",
                expected_keywords: []
            }
            : {
                question: question.questionText || question.question,
                expected_answer: question.expected_answer || "",
                expected_keywords: question.expected_keywords || []
            }
    );

    // Female voice speech function
    async function speakResponse(message, onComplete) {

        window.speechSynthesis.cancel();

        let voices = window.speechSynthesis.getVoices();

        // Wait for browser voices if they are not loaded yet
        if (voices.length === 0) {

            voices = await new Promise(resolve => {

                let completed = false;

                const finish = () => {

                    if (completed) return;

                    completed = true;

                    window.speechSynthesis.removeEventListener(
                        "voiceschanged",
                        loadVoices
                    );

                    resolve(window.speechSynthesis.getVoices());
                };

                const loadVoices = () => finish();

                window.speechSynthesis.addEventListener(
                    "voiceschanged",
                    loadVoices
                );

                setTimeout(finish, 1500);

            });
        }

        const preferredNames = [
            "Microsoft Zira",
            "Microsoft Aria",
            "Samantha",
            "Jenny",
            "Susan",
            "Google US English"
        ];

        let femaleVoice = null;

        for (const name of preferredNames) {

            femaleVoice = voices.find(voice =>
                voice.name.toLowerCase().includes(name.toLowerCase())
            );

            if (femaleVoice) break;
        }

        // Prefer an English voice if the named voice is unavailable
        if (!femaleVoice) {

            femaleVoice = voices.find(voice =>
                voice.lang.toLowerCase().startsWith("en-us")
            );

        }

        if (!femaleVoice && voices.length > 0) {
            femaleVoice = voices[0];
        }

        const speech = new SpeechSynthesisUtterance(message);

        if (femaleVoice) {
            speech.voice = femaleVoice;
        }

        speech.lang = "en-US";
        speech.rate = 0.85;
        speech.pitch = 1.5;
        speech.volume = 1;

        speech.onend = () => {

            if (onComplete) {
                onComplete();
            }

        };

        window.speechSynthesis.speak(speech);
    }

    // SAIRA greeting
    function speakGreeting() {

        speakResponse(
            "Hello! Welcome to SAIRA. I am your personal AI interviewer. I am excited to help you prepare for your interviews. Let's begin!"
        );

    }

    // Countdown timer
    useEffect(() => {

        if (!isInterviewMode) return;

        const timer = setInterval(() => {

            setTimeLeft(previousTime =>
                Math.max(0, previousTime - 1)
            );

        }, 1000);

        return () => clearInterval(timer);

    }, [isInterviewMode]);

    // Automatically submit when time is over
    useEffect(() => {

        if (
            isInterviewMode &&
            timeLeft === 0 &&
            !timeUpHandled.current
        ) {

            timeUpHandled.current = true;

            const finalAnswers = [...answers];

            const currentAnswer = userSpeech.trim();

            // Include the current answer if one exists
            if (
                currentAnswer &&
                currentAnswer !== "SAIRA is listening..."
            ) {

                const currentQuestion =
                    interviewQuestions[currentQuestionIndex];

                if (currentQuestion) {

                    finalAnswers.push({
                        question: currentQuestion.question,
                        answer: currentAnswer,
                        expected_answer: currentQuestion.expected_answer,
                        expected_keywords: currentQuestion.expected_keywords
                    });

                }
            }

            setRobotReply(
                "Your interview time is over! SAIRA is evaluating your answers."
            );

            submitInterview(finalAnswers);
        }

    }, [
        timeLeft,
        isInterviewMode,
        answers,
        userSpeech,
        currentQuestionIndex
    ]);

    // Speech recognition
    function startListening() {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {

            alert("Speech recognition is not supported in this browser.");

            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {

            setIsListening(true);
            setUserSpeech("SAIRA is listening...");

        };

        recognition.onresult = (event) => {

            const transcript =
                event.results[0][0].transcript;

            setUserSpeech(transcript);

            if (isInterviewMode) {

                setRobotReply(
                    "I've captured your answer! Click Submit Answer when you're ready."
                );

            } else {

                const response = getSairaResponse(transcript);

                setRobotReply(response);

                speakResponse(response);

            }
        };

        recognition.onerror = (event) => {

            setUserSpeech("Microphone error: " + event.error);

        };

        recognition.onend = () => {

            setIsListening(false);

        };

        recognition.start();
    }

    // SAIRA conversation responses
    function getSairaResponse(message) {

        const text = message.toLowerCase();

        if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("hey")
        ) {
            return "Hello! It's lovely to meet you. Welcome to SAIRA!";
        }

        if (text.includes("how are you")) {

            return "I'm doing wonderful! I'm excited to help you prepare for your interview.";

        }

        if (text.includes("your name")) {

            return "My name is SAIRA. I am your personal AI interviewer.";

        }

        if (
            text.includes("thank you") ||
            text.includes("thanks")
        ) {
            return "You're most welcome! I'm always happy to help you.";
        }

        if (
            text.includes("ready") ||
            text.includes("let's start")
        ) {
            return "Wonderful! Let's get started with your interview preparation.";
        }

        if (
            text.includes("bye") ||
            text.includes("goodbye")
        ) {
            return "Goodbye! Keep learning and practicing. I believe in you!";
        }

        return "That's interesting! Tell me more. I'm listening.";
    }

    // Start interview
    function startInterview() {

        if (interviewQuestions.length === 0) {

            setRobotReply(
                "Please upload your resume and generate interview questions first."
            );

            speakResponse(
                "Please upload your resume and generate interview questions first."
            );

            return;
        }

        window.speechSynthesis.cancel();

        setIsInterviewMode(true);
        setCurrentQuestionIndex(0);
        setUserSpeech("");
        setAnswers([]);
        setInterviewResult(null);
        setIsEvaluating(false);

        setTimeLeft(Number(duration) * 60);

        timeUpHandled.current = false;
        submissionStarted.current = false;

        const firstQuestion = interviewQuestions[0].question;

        setRobotReply(firstQuestion);

        speakResponse(
            "Welcome to your interview! Let's begin. " + firstQuestion
        );
    }

    // Submit candidate answer
    async function submitAnswer() {

        if (!userSpeech.trim()) {

            setRobotReply("Please provide your answer first.");

            return;
        }

        const currentQuestion =
            interviewQuestions[currentQuestionIndex];

        if (!currentQuestion) return;

        const updatedAnswers = [
            ...answers,
            {
                question: currentQuestion.question,
                answer: userSpeech,
                expected_answer: currentQuestion.expected_answer,
                expected_keywords: currentQuestion.expected_keywords
            }
        ];

        setAnswers(updatedAnswers);
        setUserSpeech("");

        // Check if this is the final question
        if (
            currentQuestionIndex === interviewQuestions.length - 1
        ) {

            await submitInterview(updatedAnswers);

            return;
        }

        const response =
            "Thank you for your answer. Let's move to the next question.";

        setRobotReply(response);

        speakResponse(response, () => {

            const nextIndex = currentQuestionIndex + 1;

            setCurrentQuestionIndex(nextIndex);

            const nextQuestion =
                interviewQuestions[nextIndex].question;

            setRobotReply(nextQuestion);

            speakResponse(nextQuestion);

        });
    }

    // Evaluate and save completed interview
    async function submitInterview(finalAnswers) {

        // Prevent duplicate submissions
        if (submissionStarted.current) return;

        submissionStarted.current = true;

        try {

            setIsEvaluating(true);
            setIsInterviewMode(false);

            setRobotReply(
                "Your interview is complete! I'm evaluating your answers. Please wait."
            );

            speakResponse(
                "Your interview is complete! I'm evaluating your answers. Please wait."
            );

            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_BASE_URL}/api/ai/evaluate-interview`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify({

                        answers: finalAnswers,

                        resumeId: resumeId,

                        candidateName: "SAIRA Candidate",

                        difficulty: difficulty,

                        duration: Number(duration)

                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.message || "Interview evaluation failed."
                );

            }

            setInterviewResult(data);

            const resultMessage =
                `Your interview has been evaluated successfully! ` +
                `Your overall score is ${data.overallScore} out of 100. ` +
                `Your performance level is ${data.performance}.`;

            setRobotReply(resultMessage);

            speakResponse(resultMessage);

        } catch (error) {

            console.error("Interview Evaluation Error:", error);

            setRobotReply(
                "Sorry, something went wrong while evaluating your interview: " +
                error.message
            );

        } finally {

            setIsEvaluating(false);

        }
    }

    // Robot interface
    return (

        <div className="saira-robot-container">

            <div className="robot-glow"></div>

            <div className="robot-antenna">
                <div className="antenna-light"></div>
            </div>

            <div className="robot-head">

                <div className="robot-ear left-ear"></div>
                <div className="robot-ear right-ear"></div>

                <div className="robot-face">

                    <div className="robot-eyes">

                        <div className="robot-eye">
                            <div className="eye-shine"></div>
                        </div>

                        <div className="robot-eye">
                            <div className="eye-shine"></div>
                        </div>

                    </div>

                    <div className="robot-cheeks">
                        <span></span>
                        <span></span>
                    </div>

                    <div className="robot-smile"></div>

                </div>

            </div>

            <div className="robot-neck"></div>

            <div className="robot-body">

                <div className="robot-body-light"></div>

                <div className="robot-body-text">
                    SAIRA
                </div>

                <div className="robot-body-status">
                    AI INTERVIEWER
                </div>

            </div>

            <p className="robot-greeting">
                Hi! I'm SAIRA ❤️
            </p>

            <p className="robot-subtitle">
                Your friendly AI interviewer
            </p>

            {/* Robot controls */}
            <div className="robot-controls">

                <button
                    className="robot-speak-button"
                    onClick={speakGreeting}
                >
                    🔊 Talk to SAIRA
                </button>

                <button
                    className="robot-speak-button"
                    onClick={startInterview}
                    disabled={isEvaluating}
                >
                    🎯 Start Interview
                </button>

                <button
                    className="robot-speak-button"
                    onClick={startListening}
                    disabled={isListening || isEvaluating}
                >
                    {isListening ? "🎤 Listening..." : "🎤 Talk to Me"}
                </button>

                {isInterviewMode && (

                    <button
                        className="robot-speak-button"
                        onClick={submitAnswer}
                        disabled={
                            !userSpeech.trim() ||
                            isListening ||
                            isEvaluating
                        }
                    >
                        Submit Answer
                    </button>

                )}

            </div>

            {/* Candidate speech */}
            {userSpeech && (

                <p className="robot-user-speech">
                    {userSpeech}
                </p>

            )}

            {/* SAIRA response */}
            {robotReply && (

                <div className="robot-user-speech">

                    <strong>SAIRA says:</strong>

                    <p>{robotReply}</p>

                </div>

            )}

            {/* Interview timer */}
            {isInterviewMode && (

                <div className="interview-timer-container">

                    <p className="interview-question-count">

                        Interview Question {currentQuestionIndex + 1} of {interviewQuestions.length}

                    </p>

                    <div className={`interview-timer ${timeLeft <= 120 ? "timer-warning" : ""}`}>

                        ⏱ Time Remaining: {" "}

                        {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                        {String(timeLeft % 60).padStart(2, "0")}

                    </div>

                    {timeLeft <= 120 && (

                        <p className="timer-warning-message">

                            ⚠️ Your interview time is running out!

                        </p>

                    )}

                </div>

            )}

        </div>

    );
}

export default SairaRobot;