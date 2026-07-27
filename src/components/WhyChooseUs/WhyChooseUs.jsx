import "./WhyChooseUs.css";

function WhyChooseUs({ title, subtitle, features }) {
  return (
    <section className="why-choose-us">

      <div className="container">

        <div className="section-title">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <div className="features-grid">

          {features.map((feature) => (
            <div
              className="feature-card"
              key={feature.id}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;