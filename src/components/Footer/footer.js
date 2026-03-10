import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h3 className="footer-title">Kasokoso Beach</h3>
          <p>Your perfect place to relax, swim & enjoy the breeze.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/booking">Booking</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: info@lidobeach.com</p>
          <p>Phone: +256 700 000 000</p>
          <p>Location: Enteebe, Uganda</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Kasokoso Beach. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
