

import React from "react";
import "./About.css";
import { Link } from "react-router-dom";

import beach from "../assets/beach_access.jpg"; 
import restaurant from '../assets/restaurant.jpg';
import wedding from '../assets/wedding.jpg';
import accomodation from '../assets/accomodation.jpg';
import yoga from '../assets/yoga.jpg';


const servicesPreview = [
  { title: "Beach Access & Relaxation", image: beach, path: "/beach" },
  { title: "Restaurant & Dining", image: restaurant, path: "/restaurant" },
  { title: "Wedding parties", image: wedding, path: "/wedding" },
  { title: "Accommodation", image: accomodation, path: "/accommodation" },
  { title: "Rellaxation", image: yoga, path: "/rellaxation" },
];

const About = () => {
  return (
    <section className="about-section">
      {/* Hero Section */}
      <div className="about-hero">
        <img src={beach} alt="Lido Beach" className="hero-image" />
        <div className="overlay">
          <h1>Welcome to Lido Beach</h1>
          <p>Your best  destination for relaxation, fun, and unforgettable experiences and memories.</p>
        </div>
      </div>

      {/* About Overview */}
      <div className="about-container">
        <h2>About Us</h2>
        <p>
          located  along the beautiful shoreline of lake victoria , Lido Beach is a beautiful place 
           where golden sands meet 
          crystal-clear waters. Whether you're here to enjoy fresh seafoods like fish , take part in water sports like boat riding , 
          or simply unwind with a yoga session, Lido Beach offers something for everyone. Families, 
          couples, and groups alike find peace and adventure at our resort hotel in Enteebe near the Airport.
        </p>
      </div>

      {/* Video Section */}
      <div className="video-section">
        <h2>Discover Lido Beach</h2>
        <iframe
          src="https://www.tiktok.com/embed/7338701820493106437"
          width="100%"
          height="600"
          frameBorder="0"
          allowFullScreen
          title="TikTok Video"
        ></iframe>
      </div>

      {/* Mission & Vision */}
      <div className="mission-vision">
        <div className="card mission">
          <h3>Our Mission</h3>
          <p>
            To provide a world-class beach experience that blends relaxation, adventure, enjoyment and cultural heritage 
             
            while creating lasting memories for our guests and supporting the local community of Enttebe.
          </p>
        </div>
        <div className="card vision">
          <h3>Our Vision</h3>
          <p>
            To be the most admired beach destination in the region, known for hospitality, sustainability, and 
            unique experiences that inspire a deep connection with nature and culture.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="core-values">
        <h2>Our Core Values</h2>
        <ul>
          <li>Hospitality and  Friendliness</li>
          <li>Cleanliness and  Safety </li>
          <li>Sustainability and  Eco-friendliness</li>
          <li>Fun and  Entertainment for All Ages</li>
        </ul>
      </div>

      {/* Services Preview */}
      <div className="services-preview">
        <h2>Explore Our Services</h2>
        <div className="services-container">
          {servicesPreview.map((service, index) => (
            <Link key={index} to={service.path} className="service-card">
              <img src={service.image} alt={service.title} />
              <h3>{service.title}</h3>
            </Link>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="testimonials">
        <h2>What Our Guests Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>"Lido Beach is a paradise for families — we loved every moment!"</p>
            <span>- Sarah J.</span>
          </div>
          <div className="testimonial-card">
            <p>"The water sports and beach activities were amazing. Highly recommended!"</p>
            <span>- Mark T.</span>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="location">
        <h2>Visit Us</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.999999!2d36.821946!3d-1.292065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMSDFnTM5JzE2LjgiTiAzNsKwNDknMDcuMCJF!5e0!3m2!1sen!2ske!4v1618000000000!5m2!1sen!2ske"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Lido Beach Location"
        ></iframe>
      </div>

      {/* Call to Action */}
      <div className="cta">
        <h2>Plan Your Visit Today!</h2>
        <Link to="/contact">
          <button>Contact Us</button>
        </Link>
      </div>
    </section>
  );
};

export default About;
