import { Plane, Mail } from "lucide-react";

import "./Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter-section">

      <div className="newsletter-container">

        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
 
        
        <div className="newsletter-card">

          <div className="newsletter-icon">
            <Plane size={34} />
          </div>

          <h2>Ready For Your Next Adventure?</h2>

          <p>
            Join thousands of travelers receiving exclusive travel deals,
            destination guides, and members-only offers delivered straight
            to your inbox.
          </p>

          <form className="newsletter-form">

            <div className="newsletter-input">

              <Mail className="input-icon" size={20} />

              <label htmlFor="newsletter-email" className="sr-only">
                  Email Address
              </label>

              <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email address"
                  required
              />

            </div>

            <button
              type="submit"
              className="newsletter-btn"
            >
              Subscribe Now
            </button>

          </form>

          <small className="newsletter-disclaimer">
            No spam. Unsubscribe anytime. Your privacy is our priority.
          </small>

        </div>
      </div>

    </section>
  );
}

export default Newsletter;