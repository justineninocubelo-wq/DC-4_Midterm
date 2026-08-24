import { useParams, Link } from "react-router-dom";
import events from "./events.js";

function EventDetail() {
    const { id } = useParams();

    const event = events.find((event) => event.id === Number(id));

    if (!event) {
        return (
        <div className="container py-5">
            <div className="alert alert-danger">
            Event not found.
            </div>

            <Link to="/events" className="btn btn-primary">
            Back to Events
            </Link>
        </div>
        );
    }

    return (
        <div className="container py-5">
        <div className="card shadow-sm">
            <div className="card-body p-4">
            <h1>{event.title}</h1>

            <hr />

            <p>
                <strong>Date:</strong> {event.date}
            </p>

            <p>
                <strong>Time:</strong> {event.time}
            </p>

            <p>
                <strong>Location:</strong> {event.location}
            </p>

            <p>
                <strong>Description:</strong>
            </p>

            <p>{event.description}</p>

            <Link
                to="/register"
                state={{ event: event.title }}
                className="btn btn-primary me-2"
            >
                Register
            </Link>

            <Link to="/events" className="btn btn-secondary">
                Back
            </Link>
            </div>
        </div>
        </div>
    );
}

export default EventDetail;