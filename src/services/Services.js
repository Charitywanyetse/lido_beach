import React from "react";
import "./Services.css";
import { Link } from "react-router-dom";

import beach from "../../src/assets/beach_access.jpg";
import restaurant from "../../src/assets/restaurant.jpg";
import events from "../../src/assets/wedding.jpg";
import watersports from "../../src/assets/boat_riding.jpg";
import accomodation from "../../src/assets/accomodation.jpg";
import guided_tours from "../../src/assets/guided_tours.jpg";
import kids_zone from "../../src/assets/kids_zone.jpg";
import relaxation from "../../src/assets/yoga.jpg";

const services = [
  { title: "Beach Access & Relaxation", description: "Enjoy the golden sands...", image: beach, button: "Plan Your Visit", path: "/beach", type: "contact" },
  { title: "Restaurant & Bar", description: "Savor fresh seafood...", image: restaurant, button: "View Menu", path: "/restaurant", type: "booking" },
  { title: "Event Hosting", description: "Celebrate weddings...", image: events, button: "Book an Event", path: "/events", type: "booking" },
  { title: "Water Sports & Activities", description: "Enjoy jet skiing...", image: watersports, button: "Try Now", path: "/watersports", type: "contact" },
  { title: "Accommodation", description: "Stay close to the waves...", image: accomodation, button: "Book a Stay", path: "/accommodation", type: "booking" },
  { title: "Guided Tours & Excursions", description: "Explore nearby attractions...", image: guided_tours, button: "Explore More", path: "/guided-tours", type: "info" },
  { title: "Family & Kids Zone", description: "Safe play areas...", image: kids_zone, button: "Join the Fun", path: "/kids-zone", type: "contact" },
  { title: "Wellness & Relaxation", description: "Unwind with yoga...", image: relaxation, button: "Book a Session", path: "/wellness", type: "booking" },
];

const Services = () => {
  return (
    <section className="services-section">
      <h1 className="title">Our Services</h1>
      <p className="P">What We Offer</p>
      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>

            {service.type === "booking" && (
              <Link to={`/booking/${service.path.substring(1)}`}>
                <button>{service.button}</button>
              </Link>
            )}

            {service.type === "contact" && (
              <Link to={`/contact/${service.path.substring(1)}`}>
                <button>{service.button}</button>
              </Link>
            )}

            {service.type === "info" && (
              <Link to={service.path}>
                <button>{service.button}</button>
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
