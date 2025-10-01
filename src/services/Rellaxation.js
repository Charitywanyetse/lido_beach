import React from "react";
import { Link } from "react-router-dom";
import wellnessImage from "../assets/yoga.jpg"; // adjust path
import "./Rellaxation.css";

export default function Wellness() {
  return (
    <div className="wellness-page">
      <h1>Relax and Rejuvenate!</h1>
      <img src={wellnessImage} alt="Wellness & Yoga" />

      <p>
        Unwind with yoga by the waves, soothing beach massages, and evening bonfires under the stars.
      </p>

      <h2>Our Services</h2>
      <ul>
        <li>Morning Yoga – $15</li>
        <li>Beach Massage – $40</li>
        <li>Evening Bonfire & Meditation – Free</li>
      </ul>

      <Link to="/booking/wellness">
        <button>Book Now</button>
      </Link>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
