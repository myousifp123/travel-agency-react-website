import "./FeaturedPackages.css";

import packages from "../../data/packages";
import PackageCard from "../PackageCard/PackageCard";

function FeaturedPackages() {
  return (
    <section className="featured-packages">

      <div className="section-header">

        <div>
          <h2>Featured Travel Packages</h2>

          <p>
            Handpicked destinations loved by thousands of travelers.
          </p>
        </div>

        <button className="view-all-btn">
          View All Packages →
        </button>

      </div>

      <div className="packages-grid">

        {packages.map((travelPackage) => (
          <PackageCard
            key={travelPackage.id}
            travelPackage={travelPackage}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedPackages;