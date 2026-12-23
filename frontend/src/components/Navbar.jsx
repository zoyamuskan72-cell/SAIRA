import { Link } from "react-router-dom";

function Navbar() {

    return (

        <header className="navbar">

            <h2>SAIRA</h2>

            <nav>

                <Link to="/#home">Home</Link>

                <Link to="/#features">Features</Link>

                <Link to="/#interview">Interview</Link>

                <Link to="/login">Login</Link>

                <Link to="/register">Register</Link>

                <Link to="/dashboard">Dashboard</Link>

            </nav>

        </header>

    );

}

export default Navbar;