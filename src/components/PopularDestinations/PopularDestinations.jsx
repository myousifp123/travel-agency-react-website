import "./PopularDestinations.css";

import DestinationCard from "../DestinationCard/DestinationCard";

import destinations from "../../data/destinations";

function PopularDestinations() {
  return (
    <section className="popular-destinations">

      <div className="section-title">
        <h2>Popular Destinations</h2>

        <p>
          Explore the world's most loved destinations and start planning your
          next unforgettable journey.
        </p>
      </div>

      <div className="destinations-grid">

        {destinations.map((destination) => (

          <DestinationCard
            key={destination.id}
            destination={destination}
          />

        ))}

      </div>

    </section>
  );
}

export default PopularDestinations;