import "./WhyChooseUs.css";

import FeatureCard from "../FeatureCard/FeatureCard";
import features from "../../data/features";

function WhyChooseUs() {
  return (
    <section className="why-choose-us">
        
      <div className="section-title">
        <h2>Why Choose Us</h2>
        <p>
          We make every journey memorable with premium service,
          expert planning and exceptional customer support.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description} />
        ))}
      </div>

    </section>
  );
}

export default WhyChooseUs;