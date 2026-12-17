import React, { useState } from "react";
import Button from "./Button";
import { CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div
        className="form-success"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 2rem",
          textAlign: "center",
          backgroundColor: "var(--color-off-white)",
          border: "1px solid var(--color-light-gray)",
          minHeight: "400px",
          transition: "var(--transition-smooth)"
        }}
      >
        <CheckCircle size={48} className="text-gold" style={{ color: "var(--color-accent-gold)", marginBottom: "1.5rem" }} />
        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", marginBottom: "1rem" }}>
          Thank you for reaching out
        </h3>
        <p style={{ maxWidth: "450px", fontSize: "0.95rem", color: "var(--color-medium-gray)" }}>
          Your message has been successfully received. A senior advisor from The Bombay Consulting Group will contact you shortly.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="hover-underline"
          style={{
            marginTop: "2rem",
            fontSize: "0.8rem",
            fontWeight: "600",
            letterSpacing: "1.5px",
            textTransform: "uppercase"
          }}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" style={{ position: "relative" }}>
      {/* Dynamic Style Tag for Form Focus Underlines */}
      <style>{`
        .form-group {
          position: relative;
          margin-bottom: 2.5rem;
        }
        .form-input {
          width: 100%;
          padding: 10px 0;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 300;
          border: none;
          border-bottom: 1px solid var(--color-light-gray);
          background: transparent;
          color: var(--color-black);
          outline: none;
          transition: var(--transition-fast);
        }
        .form-input:focus {
          border-bottom-color: var(--color-accent-gold);
        }
        .form-label {
          position: absolute;
          left: 0;
          top: 10px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 400;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--color-medium-gray);
          pointer-events: none;
          transition: var(--transition-fast);
        }
        .form-input:focus ~ .form-label,
        .form-input:not(:placeholder-shown) ~ .form-label {
          top: -15px;
          font-size: 0.7rem;
          color: var(--color-accent-gold);
          letter-spacing: 1.5px;
        }
        .error-message {
          font-size: 0.75rem;
          color: #d32f2f;
          margin-top: 5px;
          font-weight: 400;
        }
      `}</style>

      <div className="form-group">
        <input
          type="text"
          name="name"
          id="name"
          placeholder=" "
          className="form-input"
          value={formData.name}
          onChange={handleChange}
        />
        <label htmlFor="name" className="form-label">Name *</label>
        {errors.name && <div className="error-message">{errors.name}</div>}
      </div>

      <div className="form-group">
        <input
          type="email"
          name="email"
          id="email"
          placeholder=" "
          className="form-input"
          value={formData.email}
          onChange={handleChange}
        />
        <label htmlFor="email" className="form-label">Email Address *</label>
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>

      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        <div className="form-group">
          <input
            type="tel"
            name="phone"
            id="phone"
            placeholder=" "
            className="form-input"
            value={formData.phone}
            onChange={handleChange}
          />
          <label htmlFor="phone" className="form-label">Phone Number</label>
        </div>

        <div className="form-group">
          <input
            type="text"
            name="company"
            id="company"
            placeholder=" "
            className="form-input"
            value={formData.company}
            onChange={handleChange}
          />
          <label htmlFor="company" className="form-label">Company Name</label>
        </div>
      </div>

      <div className="form-group">
        <input
          type="text"
          name="subject"
          id="subject"
          placeholder=" "
          className="form-input"
          value={formData.subject}
          onChange={handleChange}
        />
        <label htmlFor="subject" className="form-label">Subject</label>
      </div>

      <div className="form-group" style={{ marginBottom: "3rem" }}>
        <textarea
          name="message"
          id="message"
          placeholder=" "
          className="form-input"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          style={{ resize: "none", minHeight: "100px" }}
        />
        <label htmlFor="message" className="form-label">Message *</label>
        {errors.message && <div className="error-message">{errors.message}</div>}
      </div>

      <Button type="submit" disabled={isSubmitting} variant="primary" style={{ width: "100%" }}>
        {isSubmitting ? "Sending inquiry..." : "Send Enquiry"}
      </Button>
    </form>
  );
}
