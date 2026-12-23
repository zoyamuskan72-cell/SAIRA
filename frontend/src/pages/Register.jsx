import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../api";
function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleRegister(event) {

        event.preventDefault();

        setMessage("Registering...");

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/auth/register`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage(data.message);

            alert("Registration successful!");

            navigate("/login");

        } catch (error) {

            setMessage(error.message);

        }

    }

    return (

        <div className="auth-page">

            <div className="auth-container">

                <h1>SAIRA</h1>

                <h2>Create Your Account</h2>

                <p>Join SAIRA and start preparing for interviews.</p>

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />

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
                        placeholder="Create a password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        minLength="6"
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

                {message && <p>{message}</p>}

                <p>
                    Already have an account?{" "}
                    <Link to="/login">Login Here</Link>
                </p>

                <Link to="/">
                    Back to Home
                </Link>

            </div>

        </div>

    );

}

export default Register;