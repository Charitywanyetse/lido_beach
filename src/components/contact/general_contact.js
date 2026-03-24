// src/components/contact/GeneralContact.js
import React, { useState } from 'react';
import './Contact.css'; // use the same CSS or create a new one
import "./general_contact.css"

const GeneralContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="container">
        
        <p>Have a question or want to work with us? Send us a message!</p>

        <div className="contact-info">
          <h1>Contact Us</h1>    
          <h2>Our Details</h2>
          <p> 123 Beach Road, Mombasa</p>
          <p>📞 +256 700 000 000</p>
          <p>✉️ info@lidobeach.com</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a Message </h2>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default GeneralContact;