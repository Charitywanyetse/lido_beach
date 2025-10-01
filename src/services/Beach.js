import React from "react";
import { Link } from "react-router-dom";
import beachImage from "../assets/beach_access.jpg";
import "./Beach.css";

export default function Beach() {
  return (
    <div className="beach-page">
      <h1>Welcome to Our Beach!</h1>
      <img src={beachImage} alt="Beach Access" />

      <p>
        Enjoy the golden sands and crystal waves with sunbeds and cabanas for a peaceful beach day.
      </p>

      <Link to="/contact/beach">
        <button>Send Message</button>
      </Link>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
