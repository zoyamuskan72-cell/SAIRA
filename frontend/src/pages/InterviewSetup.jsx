import { useState } from "react";
import Navbar from "../components/Navbar";
import SairaRobot from "../components/SairaRobot";
import API_BASE_URL from "../api";
// Safely handle backend responses
async function handleApiResponse(response) {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message || `Server error: ${response.status}`
        );
    }

    return data;
}
function InterviewSetup() {

    const [resume, setResume] = useState(null);
    const [resumeId, setResumeId] = useState("");
    const [difficulty, setDifficulty] = useState("Beginner");
    const [duration, setDuration] = useState("10");
    const [totalQuestions, setTotalQuestions] = useState("5");
const [message, setMessage] = useState("");
const [isSubmitting, setIsSubmitting] = useState(false);

const [skills, setSkills] = useState([]);
const [questions, setQuestions] = useState([]);
    function handleResumeChange(event) {

        const selectedFile = event.target.files[0];

        if (!selectedFile) return;

        if (selectedFile.type !== "application/pdf") {
            setMessage("Please upload a PDF resume.");
            setResume(null);
            return;
        }

        setResume(selectedFile);
        setMessage("Resume selected successfully!");

    }

    async function handleSubmit(event) {

    event.preventDefault();

    if (!resume) {
        setMessage("Please upload your resume first.");
        return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
        setMessage("Please log in before starting your interview.");
        return;
    }

    try {

        setIsSubmitting(true);
        setSkills([]);
        setQuestions([]);

        // STEP 1: Upload resume
        setMessage("Uploading your resume...");

        const formData = new FormData();
        formData.append("resume", resume);

        const uploadResponse = await fetch(
            `${API_BASE_URL}/api/resume/upload`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            }
        );

        const uploadData = await handleApiResponse(uploadResponse);

        if (!uploadResponse.ok) {
            throw new Error(uploadData.message);
        }
const uploadedResumeId = uploadData.resume.id;
setResumeId(uploadedResumeId);
        console.log("Resume Uploaded:", uploadData.resume);


        // STEP 2: Extract resume and analyze skills
        setMessage("SAIRA is analyzing your resume...");

        const processResponse = await fetch(
            `${API_BASE_URL}/api/ai/process-resume/${uploadedResumeId}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const processData = await handleApiResponse(processResponse);

        const extractedSkills =
            processData.analysis?.skills_found;

        if (!Array.isArray(extractedSkills) || extractedSkills.length === 0) {
            throw new Error(
                "SAIRA could not identify any skills in your resume. Please upload another resume."
         );
        }
        setSkills(extractedSkills);

        console.log("Resume Extraction:", processData.extraction);
        console.log("Skills Found:", extractedSkills);


        // STEP 3: Generate personalized questions
        setMessage("SAIRA is preparing your interview questions...");

        const questionResponse = await fetch(
            `${API_BASE_URL}/api/ai/generate-questions`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    skills: extractedSkills,
                    difficulty: difficulty,
                    total_questions: Number(totalQuestions)
                })
            }
        );

        const questionData = await handleApiResponse(questionResponse);

        if (
            !Array.isArray(questionData.questions) ||
            questionData.questions.length === 0
        ) {
            throw new Error(
                "SAIRA could not generate interview questions. Please try again."
        );
    }

    setQuestions(questionData.questions);

        console.log("Generated Questions:", questionData);

        setMessage(
            "Success! SAIRA has analyzed your resume and prepared your questions."
        );

    } catch (error) {

        console.error("SAIRA Interview Preparation Error:", error);

        setMessage(error.message || "Something went wrong.");

    } finally {

        setIsSubmitting(false);

    }
    }
    return (

        <div className="interview-setup-page">

            <Navbar />

            <div className="interview-setup-container">

                <h2>Prepare for Your SAIRA Interview</h2>

                <p>
                    Upload your resume and configure your
                    personalized AI interview.
                </p>
<SairaRobot
    questions={questions}
    resumeId={resumeId}
    difficulty={difficulty}
    duration={duration}
/>
                <form onSubmit={handleSubmit}>

                    <h3>1. Upload Your Resume</h3>

                    <input
                        type="file"
                        accept=".pdf"
                        onChange={handleResumeChange}
                    />

                    {resume && (
                        <p>Selected Resume: {resume.name}</p>
                    )}

                    <h3>2. Choose Interview Difficulty</h3>

                    <select
                        value={difficulty}
                        onChange={(event) =>
                            setDifficulty(event.target.value)
                        }
                    >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Moderate">Moderate</option>
                    </select>

                    <h3>3. Select Interview Duration</h3>

                    <select
                        value={duration}
                        onChange={(event) =>
                            setDuration(event.target.value)
                        }
                    >
                        <option value="10">10 Minutes</option>
                        <option value="20">20 Minutes</option>
                        <option value="30">30 Minutes</option>
                    </select>

                    <h3>4. Number of Questions</h3>

                    <select
                        value={totalQuestions}
                        onChange={(event) =>
                            setTotalQuestions(event.target.value)
                        }
                    >
                        <option value="5">5 Questions</option>
                        <option value="10">10 Questions</option>
                        <option value="15">15 Questions</option>
                    </select>

                    <button type="submit" disabled={isSubmitting}>
    {isSubmitting
        ? "Uploading Resume..."
        : "Start Interview Preparation"}
</button>

                    {message && (
    <p>{message}</p>
)}

{skills.length > 0 && (
    <div className="resume-skills-result">

        <h3>Skills Found in Your Resume</h3>

        <ul>
            {skills.map((skill, index) => (
                <li key={index}>{skill}</li>
            ))}
        </ul>

    </div>
)}

{questions.length > 0 && (
    <div className="generated-questions">

        <h3>SAIRA's Personalized Interview Questions</h3>

        {questions.map((question, index) => (
            <p key={index}>
                <strong>Question {index + 1}:</strong>{" "}
                {typeof question === "string"
                    ? question
                    : question.question}
            </p>
        ))}

    </div>
)}
                </form>

            </div>

        </div>

    );

}

export default InterviewSetup;
