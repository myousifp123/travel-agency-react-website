import "./TestimonialCard.css";

import { Star, Quote } from "lucide-react";

function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">

      <Quote className="quote-icon" size={34} />

      {/* Optional Destination Badge */}
      {testimonial.destination && (
        <span className="testimonial-destination">
          {testimonial.destination}
        </span>
      )}

      <div className="testimonial-stars">
        {[...Array(testimonial.rating)].map((_, index) => (
          <Star
            key={index}
            size={18}
            fill="currentColor"
          />
        ))}
      </div>

      <p className="testimonial-review">
        "{testimonial.review}"
      </p>

      <div className="testimonial-user">

        <img
          src={testimonial.image}
          alt={testimonial.name}
          loading="lazy"
          decoding="async"
        />

        <div>
          <span className="testimonial-name">
            {testimonial.name}
          </span>

          <span className="testimonial-country">
            {testimonial.country}
          </span>
        </div>

      </div>

    </div>
  );
}

export default TestimonialCard;