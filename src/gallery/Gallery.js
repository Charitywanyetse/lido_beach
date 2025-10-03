// src/components/Gallery/Gallery.js
import React from "react";
import "./Gallery.css";

// Example images
import beach from "../assets/beach_access.jpg";
import restaurant from "../assets/restaurant.jpg";
import event from "../assets/wedding.jpg";
import watersports from "../assets/boat_riding.jpg";

const galleryItems = [
  { id: 1, title: "Beach View", image: beach },
  { id: 2, title: "Restaurant", image: restaurant },
  { id: 3, title: "Events & Weddings", image: event },
  { id: 4, title: "Water Sports", image: watersports },
];

const Gallery = () => {
  return (
    <div className="gallery-container">
      <h1>Gallery</h1>
      <p>Take a look at some of our favorite moments and places!</p>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
