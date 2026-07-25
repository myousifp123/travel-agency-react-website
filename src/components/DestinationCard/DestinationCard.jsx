import "./DestinationCard.css";

import { MapPin, Star } from "lucide-react";

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">

      <img
        src={destination.image}
        alt={destination.city}
        loading="lazy"
        decoding="async"
      />

      <div className="destination-overlay">

        <h3>{destination.city}</h3>

        <div className="destination-footer">

          <div className="location-pill">
            <MapPin size={18} />
            <span>{destination.country}</span>
          </div>

          <div className="rating-badge">
            <Star
              size={18}
              fill="currentColor"
            />
            <span>{destination.rating}</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default DestinationCard;