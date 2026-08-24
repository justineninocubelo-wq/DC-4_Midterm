import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import events from "./events.js";

function Register() {
    const navigate = useNavigate();
    const location = useLocation();

    const selectedEvent = location.state?.event || "";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        event: selectedEvent,
    });

    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
        ...formData,
        [name]: value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        const newErrors = {};

        if (formData.name.trim() === "") {
        newErrors.name = "Name is required.";
        }

        if (formData.email.trim() === "") {
        newErrors.email = "Email is required.";
        } else if (!formData.email.includes("@")) {
        newErrors.email = "Please enter a valid email address.";
        }

        if (formData.event === "") {
        newErrors.event = "Please select an event.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
        navigate("/confirmation", {
            state: {
            name: formData.name,
            event: formData.event,
            },
        });
        }
    }

    return (
        <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-md-7 col-lg-6">
            <div className="card shadow-sm">
                <div className="card-body p-4">
                <h2 className="text-center mb-4">Event Registration</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                    <label className="form-label">Full Name</label>

                    <input
                        type="text"
                        className={`form-control ${
                        errors.name ? "is-invalid" : ""
                        }`}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                    />

                    {errors.name && (
                        <div className="invalid-feedback">
                        {errors.name}
                        </div>
                    )}
                    </div>

                    <div className="mb-3">
                    <label className="form-label">Email Address</label>

                    <input
                        type="text"
                        className={`form-control ${
                        errors.email ? "is-invalid" : ""
                        }`}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                    />

                    {errors.email && (
                        <div className="invalid-feedback">
                        {errors.email}
                        </div>
                    )}
                    </div>

                    <div className="mb-4">
                    <label className="form-label">Select Event</label>

                    <select
                        className={`form-select ${
                        errors.event ? "is-invalid" : ""
                        }`}
                        name="event"
                        value={formData.event}
                        onChange={handleChange}
                    >
                        <option value="">Choose an event</option>

                        {events.map((event) => (
                        <option key={event.id} value={event.title}>
                            {event.title}
                        </option>
                        ))}
                    </select>

                    {errors.event && (
                        <div className="invalid-feedback">
                        {errors.event}
                        </div>
                    )}
                    </div>

                    <div className="d-grid">
                    <button type="submit" className="btn btn-primary">
                        Register
                    </button>
                    </div>
                </form>
                </div>
            </div>
            </div>
        </div>
        </div>
    );
}

export default Register;