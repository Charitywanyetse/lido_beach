import React from "react";
import { useParams, Link } from "react-router-dom";
import { contactServices } from ".././contact/ContactServices";

export default function ContactPage() {
  const { serviceId } = useParams(); // /contact/:serviceId
  const service = contactServices.find((s) => s.id === serviceId);

  if (!service) return <p>Service not found.</p>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
      {service.image && (
        <img src={service.image} alt={service.title} className="w-full rounded mb-6" />
      )}
      <p className="text-lg mb-6">{service.description}</p>

      <Link to={`/contact-form?service=${service.id}`}>
        <button className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
          Send Message
        </button>
      </Link>

      <Link to="/services" className="block mt-6 text-blue-500">
        ← Back to Services
      </Link>
    </div>
  );
}
