import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleLogin(event) {

        event.preventDefault();

        setMessage("Logging in...");

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/auth/login`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            // Save JWT token
            localStorage.setItem("token", data.token);

            // Save user information
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            alert("Login successful!");

            navigate("/dashboard");

        } catch (error) {

            setMessage(error.message);

        }

    }

    return (

        <div className="auth-page">

            <div className="auth-container">

                <h1>SAIRA</h1>

                <h2>Welcome Back!</h2>

                <p>Login to continue your interview journey.</p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                {message && <p>{message}</p>}

                <p>
                    Don't have an account?{" "}
                    <Link to="/register">Register Here</Link>
                </p>

                <Link to="/">
                    Back to Home
                </Link>

            </div>

        </div>

    );

}

export default Login;