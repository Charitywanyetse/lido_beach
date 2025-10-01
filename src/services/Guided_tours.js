import React from "react";
import { Link } from "react-router-dom";
import guidedToursImage from "../assets/guided_tours.jpg";
import "./Guided_tour.css";

export default function Guided_tours() {
  return (
    <div className="guided-tours-page">
      <h1>Explore with Our Expert Guides!</h1>
      <img src={guidedToursImage} alt="Guided Tours" />

      <p>
        Discover nearby attractions, nature trails, and cultural experiences with our guided tours. 
        Each tour is designed to be fun, educational, and unforgettable.
      </p>

      {/* Example embedded video for tours */}
      <video controls>
        <source src="/videos/tour-preview.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
