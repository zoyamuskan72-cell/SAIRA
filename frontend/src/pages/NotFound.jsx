import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div className="not-found-page">

            <h1>404</h1>

            <h2>Oops! Page Not Found</h2>

            <p>
                The page you are looking for does not exist.
            </p>

            <p>
                Let's get you back to SAIRA.
            </p>

            <Link to="/">
                Back to Home
            </Link>

        </div>

    );

}

export default NotFound;