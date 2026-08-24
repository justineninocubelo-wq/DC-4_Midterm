import { Link } from "react-router-dom";

function NavBar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
            <Link className="navbar-brand fw-bold" to="/">
            EventHub
            </Link>

            <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            >
            <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
            <div className="navbar-nav ms-auto">
                <Link className="nav-link" to="/">
                Home
                </Link>

                <Link className="nav-link" to="/events">
                Events
                </Link>

                <Link className="nav-link" to="/register">
                Register
                </Link>
            </div>
            </div>
        </div>
        </nav>
    );
}

export default NavBar;