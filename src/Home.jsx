import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="container py-5">
        <div className="p-5 bg-light rounded-3 shadow-sm text-center">
            <h1 className="display-4 fw-bold">Welcome to EventHub</h1>

            <p className="lead mt-3">
            EventHub is a simple website where students can discover upcoming
            events and register to attend.
            </p>

            <Link to="/events" className="btn btn-primary btn-lg mt-3">
            Browse Events
            </Link>
        </div>
        </div>
    );
}

export default Home;