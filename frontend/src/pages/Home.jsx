import { Link } from "react-router-dom";
import "../App.css";
import FeatureCard from "../components/FeatureCard";
import Navbar from "../components/Navbar";

import {
    FileText,
    BrainCircuit,
    ChartNoAxesCombined,
    Sparkles,
    ShieldCheck,
    MessageCircle,
    ArrowRight,
    CheckCircle2,
    Upload,
    Settings,
    Trophy
} from "lucide-react";

function Home() {

    return (

        <div className="app saira-home">

            <Navbar />

            {/* HERO SECTION */}

            <main className="home-hero" id="home">

                <div className="home-hero-content">

                    <span className="home-tag">
                        <Sparkles size={15} />
                        YOUR PERSONAL AI INTERVIEW PARTNER
                    </span>

                    <h1>
                        Your Dream Career
                        <br />
                        Starts With <span>SAIRA.</span>
                    </h1>

                    <h2>
                        Practice Smarter. Speak Confidently. Shine Brighter.
                    </h2>

                    <p>
                        Meet your personal AI interviewer. Upload your resume,
                        practice personalized interview questions and discover
                        your potential with intelligent feedback.
                    </p>

                    <div className="home-hero-buttons">

                        <Link
                            to="/interview-setup"
                            className="home-primary-btn"
                        >
                            Start Your Interview
                            <ArrowRight size={19} />
                        </Link>

                        <a
                            href="#how-it-works"
                            className="home-secondary-btn"
                        >
                            Explore SAIRA
                        </a>

                    </div>

                    <div className="home-trust-points">

                        <span>
                            <CheckCircle2 size={16} />
                            Resume-Based Questions
                        </span>

                        <span>
                            <CheckCircle2 size={16} />
                            Personalized Feedback
                        </span>

                    </div>

                </div>

                {/* CSS ROBOT MASCOT */}

                <div className="home-robot-area">

                    <div className="home-decoration decoration-one">✦</div>
                    <div className="home-decoration decoration-two">✨</div>
                    <div className="home-decoration decoration-three">♡</div>

                    <div className="home-robot-card">

                        <div className="home-robot-label">
                            <span className="online-dot"></span>
                            SAIRA IS READY!
                        </div>

                        <div className="home-robot">

                            <div className="home-antenna">
                                <span></span>
                            </div>

                            <div className="home-robot-head">

                                <div className="home-robot-ear left"></div>
                                <div className="home-robot-ear right"></div>

                                <div className="home-robot-face">

                                    <div className="home-robot-eyes">
                                        <span></span>
                                        <span></span>
                                    </div>

                                    <div className="home-robot-smile"></div>

                                    <div className="home-robot-cheeks">
                                        <span>●</span>
                                        <span>●</span>
                                    </div>

                                </div>

                            </div>

                            <div className="home-robot-neck"></div>

                            <div className="home-robot-body">
                                <strong>SAIRA</strong>
                                <small>YOUR AI FRIEND 💜</small>
                            </div>

                            <div className="home-robot-arm left"></div>
                            <div className="home-robot-arm right"></div>

                        </div>

                        <div className="home-robot-message">
                            Hi! I'm SAIRA 💜
                            <span>Ready to help you achieve your dream job!</span>
                        </div>

                    </div>

                    <div className="floating-note note-one">
                        <Sparkles size={18} />
                        Smart AI Practice
                    </div>

                    <div className="floating-note note-two">
                        <Trophy size={18} />
                        Build Your Confidence
                    </div>

                </div>

            </main>


            {/* FEATURES SECTION */}

            <section className="home-features" id="features">

                <div className="home-section-heading">

                    <span>WHAT SAIRA OFFERS</span>

                    <h2>
                        Everything You Need to
                        <span> Succeed.</span>
                    </h2>

                    <p>
                        Your complete interview preparation partner,
                        designed to make every practice session count.
                    </p>

                </div>

                <div className="home-feature-grid">

                    <div className="home-feature-card">
                        <div className="home-feature-icon purple">
                            <FileText size={29} />
                        </div>

                        <h3>Smart Resume Analysis</h3>

                        <p>
                            Upload your resume and let SAIRA identify
                            your skills to create relevant interview questions.
                        </p>

                        <span>01</span>
                    </div>

                    <div className="home-feature-card">
                        <div className="home-feature-icon pink">
                            <BrainCircuit size={29} />
                        </div>

                        <h3>AI-Powered Interviews</h3>

                        <p>
                            Practice personalized technical and interview
                            questions based on your experience and skills.
                        </p>

                        <span>02</span>
                    </div>

                    <div className="home-feature-card">
                        <div className="home-feature-icon blue">
                            <ChartNoAxesCombined size={29} />
                        </div>

                        <h3>Detailed Performance Report</h3>

                        <p>
                            Understand your answers through intelligent
                            evaluation, scores and improvement suggestions.
                        </p>

                        <span>03</span>
                    </div>

                    <div className="home-feature-card">
                        <div className="home-feature-icon yellow">
                            <MessageCircle size={29} />
                        </div>

                        <h3>Personalized Feedback</h3>

                        <p>
                            Discover your strengths and weaknesses
                            and learn how to improve your interview skills.
                        </p>

                        <span>04</span>
                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}

            <section className="home-how-section" id="how-it-works">

                <div className="home-section-heading">

                    <span>YOUR JOURNEY WITH SAIRA</span>

                    <h2>
                        Four Simple Steps to
                        <span> Interview Success.</span>
                    </h2>

                    <p>
                        Getting interview-ready has never been this simple.
                    </p>

                </div>

                <div className="home-steps-grid">

                    <div className="home-step-card">
                        <div className="home-step-icon">
                            <Upload size={28} />
                        </div>

                        <span>STEP 01</span>

                        <h3>Upload Your Resume</h3>

                        <p>
                            Share your resume so SAIRA can understand your skills.
                        </p>
                    </div>

                    <div className="home-step-card">
                        <div className="home-step-icon">
                            <Settings size={28} />
                        </div>

                        <span>STEP 02</span>

                        <h3>Customize Interview</h3>

                        <p>
                            Select your difficulty level and interview duration.
                        </p>
                    </div>

                    <div className="home-step-card">
                        <div className="home-step-icon">
                            <MessageCircle size={28} />
                        </div>

                        <span>STEP 03</span>

                        <h3>Attend Your Interview</h3>

                        <p>
                            Answer personalized questions and practice confidently.
                        </p>
                    </div>

                    <div className="home-step-card">
                        <div className="home-step-icon">
                            <Trophy size={28} />
                        </div>

                        <span>STEP 04</span>

                        <h3>Explore Your Results</h3>

                        <p>
                            Receive your performance score and helpful feedback.
                        </p>
                    </div>

                </div>

            </section>


            {/* WHY SAIRA */}

            <section className="home-why-section">

                <div className="home-why-content">

                    <span>WHY CHOOSE SAIRA?</span>

                    <h2>
                        More Than Practice.
                        <br />
                        A Step Towards Your <span>Future.</span>
                    </h2>

                    <p>
                        Every interview is an opportunity to learn something new.
                        SAIRA helps you practice at your own pace, understand
                        your performance and become more confident with every attempt.
                    </p>

                    <div className="home-benefit">
                        <ShieldCheck size={22} />
                        Practice in a comfortable environment.
                    </div>

                    <div className="home-benefit">
                        <ShieldCheck size={22} />
                        Learn from your interview performance.
                    </div>

                    <div className="home-benefit">
                        <ShieldCheck size={22} />
                        Track your improvement over time.
                    </div>

                    <Link
                        to="/interview-setup"
                        className="home-primary-btn"
                    >
                        Start Preparing Now
                        <ArrowRight size={18} />
                    </Link>

                </div>

                <div className="home-why-decoration">
                    <div className="why-circle">
                        <div className="why-inner-circle">
                            <Trophy size={65} />
                            <h3>Your Success</h3>
                            <p>Begins With Preparation</p>
                            <Sparkles size={24} />
                        </div>
                    </div>
                </div>

            </section>


            {/* FINAL CALL TO ACTION */}

            <section className="home-final-cta">

                <div className="cta-sparkle">✦</div>

                <Sparkles size={35} />

                <h2>
                    Your Dream Career Is Waiting.
                </h2>

                <p>
                    Take the first step today. Practice with SAIRA
                    and become the confident candidate you've always wanted to be.
                </p>

                <Link
                    to="/interview-setup"
                    className="home-cta-btn"
                >
                    Let's Begin Your Journey
                    <ArrowRight size={19} />
                </Link>

                <div className="cta-bottom-text">
                    Made with 💜 by SAIRA
                </div>

            </section>

        </div>

    );

}

export default Home;