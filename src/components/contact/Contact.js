// src/contact/ContactPage.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import { contactServices } from "./ContactServices"; // simplified path
import "./Contact.css";

export default function ContactPage() {
  const { serviceId } = useParams(); // /contact/:serviceId
  const service = contactServices.find((s) => s.id === serviceId);

  if (!service) return <p className="contact-container">Service not found.</p>;

  return (
    <div className="contact-container">
      <h1>{service.title}</h1>

      {service.image && (
        <img
          src={service.image}
          alt={service.title}
          className="contact-image"
        />
      )}

      <p>{service.description}</p>

      <Link to={`/contact/${service.id}`}>
         <button>Send Message</button>
      </Link>

      <Link to="/services" className="contact-back">
        ← Back to Services
      </Link>
    </div>
  );
}
