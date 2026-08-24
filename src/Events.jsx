import { Link } from "react-router-dom";
import events from "./events.js";

function Events() {
    return (
        <div className="container py-5">
        <h1 className="mb-4">Upcoming Events</h1>

        <div className="row g-4">
            {events.map((event) => (
            <div className="col-md-4" key={event.id}>
                <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <h5 className="card-title">{event.title}</h5>

                    <p className="card-text">
                    <strong>Date:</strong> {event.date}
                    </p>

                    <p className="card-text">
                    <strong>Location:</strong> {event.location}
                    </p>
                </div>

                <div className="card-footer bg-white border-0 pb-3">
                    <Link
                    to={`/events/${event.id}`}
                    className="btn btn-outline-primary"
                    >
                    View Details
                    </Link>
                </div>
                </div>
            </div>
            ))}
        </div>
        </div>
    );
}

export default Events;