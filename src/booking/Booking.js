import React from "react";
import { useParams, Link } from "react-router-dom";
import { bookingServices } from "../booking/BookingServices";


export default function BookingPage() {
  const { serviceId } = useParams(); // /booking/:serviceId
  const service = bookingServices.find((s) => s.id === serviceId);

  if (!service) return <p>Service not found.</p>;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">{service.title}</h1>
      {service.image && (
        <img src={service.image} alt={service.title} className="w-full rounded mb-6" />
      )}
      <p className="text-lg mb-6">{service.description}</p>

      {service.extraInfo && (
        <ul className="mb-6 list-disc list-inside">
          {service.extraInfo.map((item, index) =>
            typeof item === "string" ? (
              <li key={index}>{item}</li>
            ) : (
              <li key={index}>
                {item.name} {item.price ? `– $${item.price}` : ""}
              </li>
            )
          )}
        </ul>
      )}

      <Link to={`/booking-form?service=${service.id}`}>
        <button className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600">
          Book Now
        </button>
      </Link>

      <Link to="/services" className="block mt-6 text-blue-500">
        ← Back to Services
      </Link>
    </div>
  );
}
