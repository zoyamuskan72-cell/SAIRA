import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import API_BASE_URL from "../api";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    LabelList,
    LineChart,
    Line
} from "recharts";

import {
    LayoutDashboard,
    PlusCircle,
    History,
    ChartNoAxesCombined,
    Home,
    Sparkles,
    BookOpen,
    Mic,
    Rocket,
    Award,
    Target,
    CalendarDays,
    TrendingUp,
    FileText
} from "lucide-react";

function Dashboard() {

    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH INTERVIEW HISTORY

    useEffect(() => {

        async function fetchInterviews() {

            try {

                const token = localStorage.getItem("token");

                if (!token) {
                    throw new Error("Please log in to view your dashboard.");
                }

                const response = await fetch(
                    `${API_BASE_URL}/api/auth/interviews`,
                    {
                        method: "GET",
                        headers: {
                            "Authorization": `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch interviews."
                    );
                }

                setInterviews(data.interviews || []);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }

        }

        fetchInterviews();

    }, []);

    // DASHBOARD STATISTICS

    const dashboardStats = {

        totalInterviews: interviews.length,

        averageScore: interviews.length > 0
            ? Math.round(
                interviews.reduce(
                    (total, interview) =>
                        total + interview.overallScore, 0
                ) / interviews.length
            )
            : 0,

        bestScore: interviews.length > 0
            ? Math.max(
                ...interviews.map(
                    interview => interview.overallScore
                )
            )
            : 0,

        lastInterview: interviews.length > 0
            ? new Date(
                interviews[0].completedAt
            ).toLocaleDateString()
            : "Not available"

    };
// AVERAGE SCORE PERFORMANCE LABEL

const averageScoreLabel =
    interviews.length === 0
        ? "Not started"
        : dashboardStats.averageScore >= 85
            ? "Excellent"
            : dashboardStats.averageScore >= 70
                ? "Good"
                : dashboardStats.averageScore >= 50
                    ? "Average"
                    : "Needs Improvement";

// LATEST INTERVIEW

const latestInterview = interviews.length > 0
    ? interviews[0]
    : null;

const scoreProgress = Math.min(
    100,
    Math.max(0, dashboardStats.averageScore)
);
    // PERFORMANCE DISTRIBUTION

    const performanceData = [
        { category: "Excellent", count: 0 },
        { category: "Good", count: 0 },
        { category: "Average", count: 0 },
        { category: "Needs Improvement", count: 0 }
    ].map(item => ({
        ...item,
        count: interviews.filter(
            interview => interview.performance === item.category
        ).length
    }));

    // INTERVIEW TREND

    // VALIDATE INTERVIEW SCORES

const validScoreInterviews = interviews.filter(interview => {
    const score = interview.overallScore;

    return (
        score !== null &&
        score !== undefined &&
        score !== "" &&
        Number.isFinite(Number(score)) &&
        Number(score) >= 0 &&
        Number(score) <= 100
    );
});

// INTERVIEW PERFORMANCE TREND

const interviewTrend = [...validScoreInterviews]
    .reverse()
    .map((interview, index) => ({
        interview: `Interview ${index + 1}`,
        score: Number(interview.overallScore)
    }));

    return (

        <div className="dashboard-page">

            <div className="dashboard-layout">

                {/* SIDEBAR */}

                <aside className="saira-sidebar">

                    <div className="sidebar-logo">
                        <span className="sidebar-logo-icon">🤖</span>
                        <h2>SAIRA</h2>
                        <small>AI INTERVIEWER</small>
                    </div>

                    <p className="sidebar-heading">MENU</p>

                    <nav className="sidebar-navigation">

                        <a href="#dashboard-home" className="sidebar-link active">
                            <LayoutDashboard size={20} />
                            Dashboard
                        </a>

                        <Link to="/interview-setup" className="sidebar-link">
                            <PlusCircle size={20} />
                            New Interview
                        </Link>

                        <a href="#interview-history" className="sidebar-link">
                            <History size={20} />
                            Interview History
                        </a>

                        <a href="#performance" className="sidebar-link">
                            <ChartNoAxesCombined size={20} />
                            Performance
                        </a>

                        <Link to="/" className="sidebar-link">
                            <Home size={20} />
                            Home
                        </Link>

                    </nav>

                    <div className="sidebar-bottom">
                        <Sparkles size={18} />
                        <p>Believe in yourself!</p>
                        <small>SAIRA is cheering for you 💜</small>
                    </div>

                </aside>

                {/* MAIN DASHBOARD */}

                <main className="dashboard-content" id="dashboard-home">

                    {/* WELCOME SECTION */}

                    <section className="dashboard-hero">

                        <div className="dashboard-hero-content">

                            <span className="dashboard-tag">
                                ✨ YOUR AI INTERVIEW PARTNER
                            </span>

                            <h1>
                                Welcome to Your <span>SAIRA</span> Dashboard!
                            </h1>

                            <h3>
                                Practice Today. Succeed Tomorrow.
                            </h3>

                            <p>
                                Meet SAIRA, your personal AI interview partner.
                                Practice your skills, build confidence and get
                                ready to achieve your dream career!
                            </p>

                            <Link
                                to="/interview-setup"
                                className="dashboard-start-btn"
                            >
                                Start a New Interview →
                            </Link>

                        </div>

                        {/* SAIRA ROBOT */}

                        <div className="dashboard-hero-image">

                            <div className="saira-mascot">

                                <div className="robot-sparkle">✨</div>

                                <div className="saira-antenna">
                                    <span></span>
                                </div>

                                <div className="saira-head">

                                    <div className="saira-ear left"></div>
                                    <div className="saira-ear right"></div>

                                    <div className="saira-face">

                                        <div className="saira-eyes">
                                            <span></span>
                                            <span></span>
                                        </div>

                                        <div className="saira-smile"></div>

                                        <div className="saira-cheeks">
                                            <span>●</span>
                                            <span>●</span>
                                        </div>

                                    </div>

                                </div>

                                <div className="saira-neck"></div>

                                <div className="saira-body">
                                    <span>SAIRA</span>
                                    <small>AI FRIEND 💜</small>
                                </div>

                                <div className="saira-arm left"></div>
                                <div className="saira-arm right"></div>

                                <div className="robot-message">
                                    Hi! I'm SAIRA 💜
                                    <span>Let's prepare for your dream job!</span>
                                </div>

                            </div>

                        </div>

                    </section>

                    {/* DAILY MOTIVATION */}

                    <section className="daily-motivation">

                        <h2>✨ A Little Motivation for You</h2>

                        <p>
                            "Great things never come from comfort zones.
                            Keep challenging yourself and believe in your potential."
                        </p>

                        <span>— Your SAIRA Motivation Corner</span>

                    </section>

                    {/* STATISTICS */}

                    <section className="dashboard-statistics">

                        <h2>Your Interview Overview</h2>

                        <div className="dashboard-cards">

                            <div className="dashboard-card stat-card">
                                <div className="stat-icon purple">
                                    <FileText size={23} />
                                </div>
                                <h3>Total Interviews</h3>
                                <h2>{dashboardStats.totalInterviews}</h2>
                                <p>Interviews completed</p>
                            </div>

                            <div className="dashboard-card stat-card">
    <div className="stat-icon pink">
        <TrendingUp size={23} />
    </div>

    <h3>Average Score</h3>

    <h2>{dashboardStats.averageScore}/100</h2>

    <p>Your overall performance</p>

    <div className="score-progress-track">
        <div
            className="score-progress-fill"
            style={{ width: `${scoreProgress}%` }}
        ></div>
    </div>

    <small className="score-progress-label">
        {averageScoreLabel} performance
    </small>
</div>
                            <div className="dashboard-card stat-card">
                                <div className="stat-icon yellow">
                                    <Award size={23} />
                                </div>
                                <h3>Best Score</h3>
                                <h2>{dashboardStats.bestScore}/100</h2>
                                <p>Your highest interview score</p>
                            </div>
<div className="dashboard-card stat-card">
    <div className="stat-icon blue">
        <CalendarDays size={23} />
    </div>

    <h3>Last Interview</h3>

    <h2>{dashboardStats.lastInterview}</h2>

    <p>
        {latestInterview
            ? `Performance: ${latestInterview.performance || "Not available"}`
            : "Your most recent interview"}
    </p>
</div>
                        </div>

                    </section>

                    {/* PERFORMANCE CHARTS */}

                    <section className="dashboard-charts-section" id="performance">

                        <h2>Monitor Your Performance</h2>

                        <div className="dashboard-charts">

                            <div className="dashboard-card chart-card">

                                <h3>Performance Distribution</h3>

                                <p className="chart-description">
                                    See how many interviews fall into each performance category.
                                </p>

                                {interviews.length > 0 ? (

                                    <ResponsiveContainer width="100%" height={300}>

                                        <BarChart data={performanceData}>

                                            <CartesianGrid strokeDasharray="3 3" />

                                            <XAxis
                                                dataKey="category"
                                                angle={-15}
                                                textAnchor="end"
                                                height={70}
                                                interval={0}
                                            />

                                            <YAxis
                                                domain={[0, 100]}
                                                allowDecimals={false}
                                            />

                                            <Tooltip />

                                            <Legend />

                                            <Bar
                                                dataKey="count"
                                                fill="#a879e9"
                                                name="Number of Interviews"
                                                radius={[8, 8, 0, 0]}
                                            >

                                                <LabelList
                                                    dataKey="count"
                                                    position="top"
                                                />

                                            </Bar>

                                        </BarChart>

                                    </ResponsiveContainer>

                                ) : (

                                    <div className="empty-chart-message">
                                        <h3>No Performance Data Yet!</h3>
                                        <p>
                                            Complete an interview to see your performance distribution.
                                        </p>
                                    </div>

                                )}

                            </div>

                            <div className="dashboard-card chart-card">

                                <h3>Interview Performance Trend</h3>

                                <p className="chart-description">
                                    Track how your interview scores improve over time.
                                </p>

                                {interviewTrend.length > 0 ? (

                                    <ResponsiveContainer width="100%" height={300}>

                                        <LineChart
                                            data={interviewTrend}
                                            margin={{
                                                top: 20,
                                                right: 20,
                                                left: 10,
                                                bottom: 5
                                            }}
                                        >

                                            <CartesianGrid strokeDasharray="3 3" />

                                            <XAxis dataKey="interview" />

                                            <YAxis domain={[0, 100]} />

                                            <Tooltip />

                                            <Legend />

                                            <Line
                                                type="monotone"
                                                dataKey="score"
                                                stroke="#a879e9"
                                                strokeWidth={3}
                                                name="Interview Score"
                                            >

                                                <LabelList
                                                    dataKey="score"
                                                    position="top"
                                                />

                                            </Line>

                                        </LineChart>

                                    </ResponsiveContainer>

                                ) : (

                                    <div className="empty-chart-message">
                                        <h3>Your Progress Journey Starts Here!</h3>
                                        <p>
                                            Complete your first interview to see your performance trend.
                                        </p>
                                    </div>

                                )}

                            </div>

                        </div>

                    </section>

                    {/* INTERVIEW HISTORY */}

                    <section className="dashboard-history" id="interview-history">

                        <h2>📚 Your Interview History</h2>

                        {loading ? (

                            <p>Loading your interview history...</p>

                        ) : error ? (

                            <p className="dashboard-error">{error}</p>

                        ) : interviews.length > 0 ? (

                            <div className="interview-history-list">

                                {interviews.map((interview) => (

                                    <div
                                        className="history-item"
                                        key={interview._id}
                                    >

                                        <div>
                                            <h3>{interview.candidateName}</h3>

                                            <p>
                                                Difficulty: {interview.difficulty}
                                            </p>

                                            <p>
                                                Completed: {
                                                    new Date(
                                                        interview.completedAt
                                                    ).toLocaleDateString()
                                                }
                                            </p>
                                        </div>

                                        <div className="history-score">

                                            <h3>{interview.overallScore}/100</h3>

                                            <span>{interview.performance}</span>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        ) : (

                            <div className="empty-history">

                                <h3>Your Success Story Starts Here!</h3>

                                <p>
                                    You haven't completed any interviews yet.
                                    Take your first step towards interview success.
                                </p>

                                <Link
                                    to="/interview-setup"
                                    className="dashboard-button"
                                >
                                    Start Your First Interview →
                                </Link>

                            </div>

                        )}

                    </section>

                    {/* PREPARATION TIPS */}

                    <section className="preparation-tips">

                        <h2>💡 Tips to Become Interview-Ready</h2>

                        <div className="tips-container">

                            <div className="tip-card">
                                <BookOpen size={30} />
                                <h3>Learn Every Day</h3>
                                <p>
                                    Strengthen your technical knowledge through consistent learning.
                                </p>
                            </div>

                            <div className="tip-card">
                                <Mic size={30} />
                                <h3>Practice Speaking</h3>
                                <p>
                                    Improve your communication skills by explaining concepts aloud.
                                </p>
                            </div>

                            <div className="tip-card">
                                <Rocket size={30} />
                                <h3>Never Give Up</h3>
                                <p>
                                    Learn from every mistake and keep improving your performance.
                                </p>
                            </div>

                        </div>

                    </section>

                    {/* FOOTER */}

                    <section className="dashboard-footer-message">

                        <h2>Believe in Yourself. Your Future is Bright!</h2>

                        <p>
                            Stay consistent, stay curious and keep moving forward.
                            SAIRA is here to support your preparation journey.
                        </p>

                        <Link
                            to="/interview-setup"
                            className="dashboard-start-btn"
                        >
                            Continue Preparing →
                        </Link>

                    </section>

                </main>

            </div>

        </div>

    );

}

export default Dashboard;