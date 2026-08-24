import { Link, useLocation } from "react-router-dom";

function Confirmation() {
    const location = useLocation();

    const name = location.state?.name;
    const event = location.state?.event;

    return (
        <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-md-7">
            <div className="alert alert-success text-center p-5 shadow-sm">
                <h2 className="mb-3">Registration Successful!</h2>

                {name && event ? (
                <p className="lead">
                    Thanks, <strong>{name}</strong>! You are registered for{" "}
                    <strong>{event}</strong>.
                </p>
                ) : (
                <p className="lead">
                    Your registration has been submitted successfully.
                </p>
                )}

                <Link to="/events" className="btn btn-success mt-3">
                View More Events
                </Link>
            </div>
            </div>
        </div>
        </div>
    );
}

export default Confirmation;