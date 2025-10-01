import React from "react";
import { Link } from "react-router-dom";
import accommodationImage from "../assets/accomodation.jpg";
import "./Accomodation.css";

export default function Accommodation() {
  return (
    <div className="accommodation-page">
      <h1>Stay Close to the Waves!</h1>
      <img src={accommodationImage} alt="Accommodation" />

      <p>
        Cozy beachside cottages and partner hotels offering comfort and scenic views.
      </p>

      <h2>Room Options</h2>
      <ul>
        <li>Standard Room – $80</li>
        <li>Deluxe Room – $120</li>
        <li>Family Suite – $200</li>
      </ul>

      <Link to="/booking/accommodation">
        <button>Book Now</button>
      </Link>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
