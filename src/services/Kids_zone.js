import React from "react";
import { Link } from "react-router-dom";
import kidsZoneImage from "../assets/kids_zone.jpg";
import './Kids_zone.css';


export default function KidsZone() {
  return (
    <div className="kidszone-page">
      <h1>Fun for the Whole Family!</h1>
      <img src={kidsZoneImage} alt="Kids Zone" />

      <p>
        Safe play areas and fun activities designed for kids ensure the whole family enjoys their beach day.
      </p>

      <Link to="/contact/kids-zone">
        <button>Send Message</button>
      </Link>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
