import "./PackageCard.css";

function PackageCard({ travelPackage }) {
  return (
    <div className="package-card">

      <img
        src={travelPackage.image}
        alt={travelPackage.title}
        className="package-image"
      />

      <div className="package-content">

        <div className="package-meta">
          <span>⭐ {travelPackage.rating}</span>
          <span>⏱ {travelPackage.duration}</span>
        </div>

        <h3>{travelPackage.title}</h3>

        <p className="location">
          📍 {travelPackage.location}
        </p>

        <p className="description">
          {travelPackage.description}
        </p>

        <div className="package-footer">

          <h2>${travelPackage.price}</h2>

          <button className="book-btn">
            Book Now →
          </button>

        </div>

      </div>

    </div>
  );
}

export default PackageCard;