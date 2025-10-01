import React from "react";
import { Link } from "react-router-dom";
import eventsImage from "../assets/wedding.jpg";
import "./Events.css";

export default function Events() {
  return (
    <div className="events-page">
      <h1>Plan Your Event!</h1>
      <img src={eventsImage} alt="Event Hosting" />

      <p>
        Celebrate weddings, parties, or corporate retreats with our stunning beachside setup. 
        We provide full support to make your event unforgettable.
      </p>

      <h2>Event Types</h2>
      <ul>
        <li>Weddings</li>
        <li>Parties</li>
        <li>Corporate Retreats</li>
      </ul>

      <Link to="/booking/events">
        <button>Book Now</button>
      </Link>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
