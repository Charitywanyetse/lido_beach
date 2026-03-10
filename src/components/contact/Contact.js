// src/contact/ContactPage.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import { contactServices } from "./ContactServices"; // make sure path is correct
import "./Contact.css";

export default function ContactPage() {
  const { serviceId } = useParams(); // /contact/:serviceId
  const service = contactServices.find((s) => s.id === serviceId);

  if (!service) return <p className="contact-container">Service not found.</p>;

  return (
    <div className="contact-container">
      <h1>{service.title}</h1>

      {service.image && (
        <img src={service.image} alt={service.title} className="contact-image" />
      )}

      <p>{service.description}</p>

      <form className="contact-form">
        <label>
          Name:
          <input type="text" name="name" placeholder="Your Name" />
        </label>

        <label>
          Email:
          <input type="email" name="email" placeholder="Your Email" />
        </label>

        <label>
          Message:
          <textarea name="message" placeholder="Your Message"></textarea>
        </label>

        <button type="submit">Send Message</button>
      </form>
         <Link to="/" className="contact-back">
          ← Back to Services
         </Link>

    </div>
  );
}
