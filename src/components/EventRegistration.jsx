import React, { useState, useEffect } from "react";
import "../styles.css";

const EventRegistration = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "",
    tickets: 1,
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [validFields, setValidFields] = useState(0);
  const [loadingEmail, setLoadingEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Live validation
  useEffect(() => {
    let newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name required";
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }
    if (!formData.eventType) {
      newErrors.eventType = "Select an event";
    }
    if (formData.tickets < 1) {
      newErrors.tickets = "At least 1 ticket required";
    }
    if (!formData.agree) {
      newErrors.agree = "You must agree to terms";
    }

    setErrors(newErrors);
    setValidFields(Object.keys(formData).length - Object.keys(newErrors).length);
  }, [formData]);

  // Fake async email validation
  useEffect(() => {
    if (formData.email) {
      setLoadingEmail(true);
      const timer = setTimeout(() => {
        if (formData.email.toLowerCase() === "test@example.com") {
          setErrors((prev) => ({ ...prev, email: "Email already registered" }));
        }
        setLoadingEmail(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [formData.email]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleTickets = (delta) => {
    setFormData((prev) => ({
      ...prev,
      tickets: Math.max(1, prev.tickets + delta),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0 && !loadingEmail) {
      await new Promise((res) => setTimeout(res, 1000)); // fake API
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      eventType: "",
      tickets: 1,
      agree: false,
    });
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="success-msg">
        🎉 Thank you, <b>{formData.fullName}</b>! Your registration is complete.
        <br />
        <button onClick={handleReset} className="reset-btn">
          Register Another
        </button>
      </div>
    );
  }

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Register Now</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        className={errors.fullName ? "error" : "valid"}
      />
      {errors.fullName && <p className="error-text">{errors.fullName}</p>}

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className={errors.email ? "error" : "valid"}
      />
      {loadingEmail && <p className="loading">Checking email...</p>}
      {errors.email && <p className="error-text">{errors.email}</p>}

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        className={errors.phone ? "error" : "valid"}
      />
      {errors.phone && <p className="error-text">{errors.phone}</p>}

      <select
        name="eventType"
        value={formData.eventType}
        onChange={handleChange}
        className={errors.eventType ? "error" : "valid"}
      >
        <option value="">-- Select Event --</option>
        <option value="Conference">Conference</option>
        <option value="Workshop">Workshop</option>
        <option value="Webinar">Webinar</option>
      </select>
      {errors.eventType && <p className="error-text">{errors.eventType}</p>}

      <div className="ticket-counter">
        <button type="button" onClick={() => handleTickets(-1)}>-</button>
        <span>{formData.tickets}</span>
        <button type="button" onClick={() => handleTickets(1)}>+</button>
      </div>
      {errors.tickets && <p className="error-text">{errors.tickets}</p>}

      <label className="checkbox">
        <input
          type="checkbox"
          name="agree"
          checked={formData.agree}
          onChange={handleChange}
        /> I agree to terms
      </label>
      {errors.agree && <p className="error-text">{errors.agree}</p>}

      {/* Progress indicator */}
      <p className="progress">
        ✅ {validFields} of {Object.keys(formData).length} fields valid
      </p>

      <button type="submit" disabled={Object.keys(errors).length > 0 || loadingEmail}>
        {loadingEmail ? "Validating..." : "Submit"}
      </button>
      <button type="button" className="reset-btn" onClick={handleReset}>
        Clear Form
      </button>
    </form>
  );
};

export default EventRegistration;
