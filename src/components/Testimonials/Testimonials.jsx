import "./Testimonials.css";

import testimonials from "../../data/testimonilas";

import TestimonialCard from "../TestimonialCard/TestimonialCard";

function Testimonials() {

    return (

        <section className="testimonials">

            <div className="section-title">

                <h2>What Our Travelers Say</h2>

                <p>
                    Thousands of happy travelers have trusted us to create unforgettable journeys around the world.
                </p>

            </div>

            <div className="testimonials-grid">

                {testimonials.map((testimonial) => (

                    <TestimonialCard
                        key={testimonial.id}
                        testimonial={testimonial}
                    />

                ))}

            </div>

        </section>

    );
}

export default Testimonials;