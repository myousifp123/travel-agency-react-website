import "./DestinationCard.css";

import {
  MapPin,
  Star,
  ArrowRight,
} from "lucide-react";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      
      {destination.featured && (
        <div className="featured-badge">
          Featured
        </div>
      )}
      
      {destination.country && (
        <div className="country-badge">
          {destination.country}
        </div>
      )}

      <img
        src={destination.image}
        alt={destination.city}
        loading="lazy"
        decoding="async"
      />

      <div className="destination-overlay">

        <div className="destination-content">


          <div className="destination-footer">

            <div className="left-info">

              <div className="location-pill">
                <MapPin size={18} />
                <span>{destination.city}</span>
              </div>

              <div className="rating-badge">
                <Star
                  size={18}
                  fill="currentColor"
                />
                <span>{destination.rating}</span>
              </div>

            </div>

            <div className="price-tag">
              <span className="price-label">
                <strong>From</strong>
              </span>

              <span className="price">
                {destination.price}
              </span>
            </div>

          </div>

          <button className="explore-btn">
            Explore
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default DestinationCard;