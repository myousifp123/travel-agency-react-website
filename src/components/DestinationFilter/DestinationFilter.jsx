import "./DestinationFilter.css";
import { Search } from "lucide-react";

const DestinationFilter = () => {
  return (
    <section className="destination-filter">
      <div className="filter-container">

        <h2>Find Your Perfect Trip</h2>

        <p>
          Search destinations based on region, budget, or travel duration.
        </p>

        <form className="filter-form" autoComplete="off">

          <input
            id="destination-search"
            name="search"
            type="text"
            placeholder="Search destination..."
          />

          <select id="region-select" name="region" aria-label="Select Region">
            <option>All Regions</option>
            <option>Asia</option>
            <option>Europe</option>
            <option>America</option>
            <option>Africa</option>
          </select>

          <select id="budget-select" name="budget" aria-label="Select Budget">
            <option>Any Budget</option>
            <option>Under $1000</option>
            <option>$1000 - $3000</option>
            <option>$3000+</option>
          </select>

          <select id="duration-select" name="duration" aria-label="Select Duration">
            <option>Duration</option>
            <option>1 - 3 Days</option>
            <option>4 - 7 Days</option>
            <option>1 Week+</option>
          </select>

          <button className="search-btn" type="submit">
            <Search size={18} />
            <span>Search</span>
          </button>

        </form>

      </div>
    </section>
  );
};

export default DestinationFilter;