import TestimonialCard from "../TestimonialCard/TestimonialCard";
import "../Testimonials/Testimonials.css";
import destinationTestimonials from "../../data/destinationTestimonials";

function DestinationTestimonials() {

  return (

    <section className="testimonials">

      <div className="section-title">

        <h2>Experiances of our Travelers</h2>

        <p>
          Discover why thousands of explorers trust us to create unforgettable adventures across the globe.
        </p>

      </div>

      <div className="testimonials-grid">

        {destinationTestimonials.map((testimonial) => (

          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
          />

        ))}

      </div>

    </section>

  );
}

export default DestinationTestimonials;