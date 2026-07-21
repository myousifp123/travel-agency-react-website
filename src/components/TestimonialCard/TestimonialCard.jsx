import "./TestimonialCard.css";

import { Star, Quote } from "lucide-react";

function TestimonialCard({ testimonial }) {
  return (
    <div className="testimonial-card">

      <Quote className="quote-icon" size={34} />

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
        />

        <div>

          <h4>{testimonial.name}</h4>

          <span>{testimonial.country}</span>

        </div>

      </div>

    </div>
  );
}

export default TestimonialCard;