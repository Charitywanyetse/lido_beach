// src/contact/ContactPage.js
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { contactServices } from "./ContactServices"; // make sure path is correct
import "./Contact.css";

export default function ContactPage() {
  const { serviceId } = useParams(); // /contact/:serviceId
  const service = contactServices.find((s) => s.id === serviceId);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // To show success/error messages

  if (!service) return <p className="contact-container">Service not found.</p>;

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Add service title to message (optional)
    const payload = { ...formData, service: service.title };

    fetch("http://127.0.0.1:8000/api/contact-messages/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (res.ok) {
          setStatus("✅ Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        } else {
          setStatus("❌ Failed to send message. Try again.");
        }
      })
      .catch((err) => setStatus("❌ Error: " + err));
  };

  return (
    <div className="contact-container">
      <h1>{service.title}</h1>

      {service.image && (
        <img src={service.image} alt={service.title} className="contact-image" />
      )}

      <p>{service.description}</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message:
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Send Message</button>
      </form>

      {status && <p className="contact-status">{status}</p>}

      <Link to="/" className="contact-back">
        ← Back to Services
      </Link>
    </div>
  );
}