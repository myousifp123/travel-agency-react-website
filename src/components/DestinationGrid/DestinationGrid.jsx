import "./DestinationGrid.css";
import { Link } from "react-router-dom";
import DestinationCard from "../DestinationCard/DestinationCard";
import destinations from "../../data/destinations";

const DestinationGrid = () => {
  return (
    <section className="destination-grid">
      <div className="destination-grid-container">

        
        <div className="section-heading">
          <h2>Explore Our Destinations</h2>

          <p>
            Browse our carefully selected destinations from around the world.
          </p>
        </div>

        
        <div className="grid">
          {destinations.slice(0, 9).map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>

        
        <div className="load-more-container">
          <button className="load-more-btn">
            Load More Destinations
          </button>
        </div>

        <div className="destination-cta">
          <h2>Can't Find Your Dream Destination?</h2>

          <p>
            Explore our complete collection of destinations and discover
            unforgettable adventures tailored just for you.
          </p>

          <Link to="/packages">
            <button>Explore Travel Packages</button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default DestinationGrid;