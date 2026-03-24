import React from 'react';
import './testmonials.css';

const testimonialsData = [
  {
    id: 1,
    name: 'John M.',
    location: 'Nairobi',
    text: 'Amazing experience! The beach was pristine and the staff were incredibly friendly. Will definitely come back.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah K.',
    location: 'Kampala',
    text: 'Perfect getaway. The accommodation was comfortable and the food delicious. Highly recommended for families.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Michael O.',
    location: 'Dar es Salaam',
    text: 'Great water sports activities. The guides were professional and made sure we had fun safely.',
    rating: 4,
  },
  {
    id: 4,
    name: 'Anna W.',
    location: 'Mombasa',
    text: 'Beautiful location, very relaxing. The sunset views from the beach are unforgettable.',
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Guests Say</h2>
        <div className="testimonials-grid">
          {testimonialsData.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="rating">
                {'★'.repeat(testimonial.rating)}
                {'☆'.repeat(5 - testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;