import "./Hero.css";
import heroImage from "../../assets/images/man-looking-at-mountains.png";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>
          Where Every Journey Becomes a Lifetime Memory
        </h1>

        <p>
          Discover breathtaking destinations,
          unforgettable experiences,
          and exclusive travel packages
          crafted just for you.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Explore Packages
          </button>

          <button className="secondary-btn">
            Plan My Trip
          </button>

        </div>

      </div>

      <div className="hero-image">

        <img
        src={heroImage}
        alt="Travel Hero"
        />

      </div>

    </section>
  );
}

export default Hero;