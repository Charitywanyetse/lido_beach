import React from "react";
import "./Water_sport.css";
import { Link } from "react-router-dom";
import watersportsImage from "../assets/boat_riding.jpg";

export default function WaterSports() {
  return (
    <div className="watersports-page">
      <h1>Adventure Awaits!</h1>
      <img src={watersportsImage} alt="Water Sports" />
      
      <p>
        Jet skiing, boat rides, and beach volleyball for endless fun. Experience the thrill of water sports with us!
      </p>
      
      <Link to="/contact?service=watersports">
        <button>Send Message</button>
      </Link>
      
      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
