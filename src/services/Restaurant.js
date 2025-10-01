import React from "react";
import { Link } from "react-router-dom";

import restaurantImage from "../assets/restaurant.jpg";
import "./Restaurant.css";

export default function Restaurant() {
  return (
    <div className="restaurant-page">
      <h1>Welcome to Our Restaurant!</h1>
      <img src={restaurantImage} alt="Restaurant" />

      <p>
        Enjoy our delicious menu with fresh seafood, local dishes, and refreshing cocktails by the shore.
      </p>

      <h2>Full Menu</h2>
      <ul>
        <li>Grilled Fish – $12</li>
        <li>Seafood Platter – $25</li>
        <li>Local Dish of the Day – $10</li>
        <li>Fresh Juices & Cocktails – $5</li>
      </ul>

      <Link to="/booking?service=restaurant">
        <button>Book Now</button>
      </Link>

      <Link to="/services" className="back-link">
        ← Back to Services
      </Link>
    </div>
  );
}
