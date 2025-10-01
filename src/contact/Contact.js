import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Contact() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const service = queryParams.get("service");

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent regarding ${service}`);
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Contact Us About {service}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="phone" name="phone" placeholder="Your phone" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded" />

        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange}  className="w-full p-2 border rounded" />
        <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required className="w-full p-2 border rounded"></textarea>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Send Message</button>
      </form>
    </div>
  );
}
