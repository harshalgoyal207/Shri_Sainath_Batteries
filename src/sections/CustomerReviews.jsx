import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import './CustomerReviews.css';

const reviews = [
  {
    id: 1,
    name: "Rajesh Sharma",
    location: "Morena",
    text: "Shree Sainath Batteries is genuinely the best battery shop in Morena. I bought an Exide InvaTubular and they delivered and installed it for free within 2 hours. Highly recommended!",
    rating: 5,
    date: "1 month ago"
  },
  {
    id: 2,
    name: "Vikram Singh",
    location: "Gwalior",
    text: "I was looking for a reliable solar panel shop in Morena and found them. They installed a 3kW Luminous solar system at my home. Outstanding service and wholesale pricing.",
    rating: 5,
    date: "2 months ago"
  },
  {
    id: 3,
    name: "Amit Gupta",
    location: "Ambah",
    text: "My car battery died unexpectedly. I called them and they sent a mechanic with a new Amaron battery immediately. Best automotive battery shop experience.",
    rating: 5,
    date: "3 weeks ago"
  }
];

const CustomerReviews = () => {
  return (
    <section className="customer-reviews section-padding" id="reviews">
      <div className="section-header">
        <span className="subtitle">Testimonials</span>
        <h2>What Our <span className="text-gradient">Customers Say</span></h2>
        <p>Real reviews from trusted clients across Morena, Gwalior, and surrounding areas.</p>
      </div>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div key={review.id} className="review-card glass">
            <FaQuoteLeft className="quote-icon" />
            <div className="review-stars">
              {[...Array(review.rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <p className="review-text">"{review.text}"</p>
            <div className="review-author">
              <div className="author-avatar">
                {review.name.charAt(0)}
              </div>
              <div className="author-info">
                <h4>{review.name}</h4>
                <span>{review.location} • {review.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
