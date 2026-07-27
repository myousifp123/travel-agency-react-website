import "./PremiumCTA.css";

import {
  Compass,
  ShieldCheck,
  BadgeDollarSign,
  Headphones,
  ArrowRight,
} from "lucide-react";

function PremiumCTA() {
  return (
    <section className="premium-cta">

      <div className="cta-container">

        <div className="cta-circle circle-1"></div>
        <div className="cta-circle circle-2"></div>


        <div className="cta-card">

          <div className="cta-icon">
            <Compass size={42} />
          </div>

          <h2>
            Ready To Explore The World?
          </h2>

          <p>
            Your dream vacation is only one click away.
            Let our travel experts design the perfect
            journey tailored specifically for you.
          </p>

          
          <div className="cta-buttons">

            <button className="primary-btn">
              Plan My Trip
              <ArrowRight size={18} />
            </button>

            <button className="secondary-btn">
              Contact Us
            </button>

          </div>

          <div className="cta-features">

            <div className="cta-feature">
              <BadgeDollarSign size={18} />
              <span>Best Price Guarantee</span>
            </div>

            <div className="cta-feature">
              <ShieldCheck size={18} />
              <span>Secure Booking</span>
            </div>

            <div className="cta-feature">
              <Headphones size={18} />
              <span>24/7 Travel Support</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default PremiumCTA;