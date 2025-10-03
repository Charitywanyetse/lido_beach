// src/booking/Booking.js
import React, { useState } from "react";
import "./Booking.css";
import { useParams, Link } from "react-router-dom";
import { bookingServices } from "./BookingServices";

export default function Booking() {
  const { serviceId } = useParams(); // expects /booking/:serviceId
  const service = bookingServices.find((s) => s.id === serviceId);

  // State for the form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    order: "", // for restaurant
    checkIn: "", // for accommodation
    checkOut: "",
    roomType: "",
  });

  if (!service)
    return <p className="booking-container">Service not found.</p>;

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted for service:", serviceId, formData);
    alert("Form submitted successfully!");
    // You can also send this data to a server here
  };

  return (
    <div className="booking-container">
      <h1>{service.title}</h1>

      {service.image && (
        <img
          src={service.image}
          alt={service.title}
        />
      )}

      <p>{service.description}</p>

      {service.extraInfo && (
        <ul>
          {service.extraInfo.map((item, index) =>
            typeof item === "string" ? (
              <li key={index}>{item}</li>
            ) : (
              <li key={index}>
                {item.name} {item.price ? `– $${item.price}` : ""}
              </li>
            )
          )}
        </ul>
      )}

      {/* Booking Form */}
      <h2>Book this Service</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {/* Restaurant-specific field */}
        {serviceId === "restaurant" && (
          <>
            <label>Order Details</label>
            <textarea
              name="order"
              value={formData.order}
              onChange={handleChange}
              placeholder="What would you like to order?"
              required
            />
          </>
        )}

        {/* Accommodation-specific fields */}
        {serviceId === "accommodation" && (
          <>
            <label>Check-in Date</label>
            <input
              type="date"
              name="checkIn"
              value={formData.checkIn}
              onChange={handleChange}
              required
            />

            <label>Check-out Date</label>
            <input
              type="date"
              name="checkOut"
              value={formData.checkOut}
              onChange={handleChange}
              required
            />

            <label>Room Type</label>
            <select
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="standard">Standard</option>
              <option value="deluxe">Deluxe</option>
              <option value="family">Family Suite</option>
            </select>
          </>
        )}

        {/* Add more service-specific fields here as needed */}

        <button type="submit">Submit</button>
      </form>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
