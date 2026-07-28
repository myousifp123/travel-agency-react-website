import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import {
  MapPin,
  Mail,
  Phone,
  ArrowUp,
} from "lucide-react";

import Logo from "../Logo";
import "./Footer.css";

function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (

    <footer className="footer">

      <div className="section-container footer-top">

        <div className="footer-column company">

          <Logo />

          <p>
            Creating unforgettable journeys with carefully curated destinations,
            premium travel experiences and world-class customer service.
          </p>

          <div className="social-icons">

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        <div className="footer-links-wrapper">
          <div className="footer-column">

            <h3>Quick Links</h3>

            <ul>

              <li><a href="/">Home</a></li>

              <li><a href="/destinations">Destinations</a></li>

              <li><a href="/packages">Packages</a></li>

              <li><a href="/about">About Us</a></li>

              <li><a href="/contact">Contact</a></li>

            </ul>

          </div>

          <div className="footer-column">

            <h3>Popular Places</h3>

            <ul>

              <li>Paris</li>

              <li>Bali</li>

              <li>Tokyo</li>

              <li>Santorini</li>

              <li>Swiss Alps</li>

            </ul>

          </div>
        </div>

        <div className="footer-column">

          <h3>Contact</h3>

          <ul className="contact-list">

            <li>
              <MapPin size={18}/>
              Karachi, Pakistan
            </li>

            <li>
              <Mail size={18}/>
              <a href="mailto:my222231@gmail.com">
                my222231@gmail.com
              </a>
            </li>

            <li>
              <Phone size={18}/>
              <a href="tel:+923023621694">
                +92 302 3621694
              </a>
            </li>

          </ul>

        </div>

      </div>

      <div className="footer-bottom section-container">

        <p>
          © 2026 TravelGo. Crafted with ❤️ by <strong>Muhammad Yousif</strong> for travelers worldwide.
        </p>

        <button
          className="back-to-top"
          onClick={scrollTop}
        >
          <ArrowUp size={18}/>
          Back to Top
        </button>

      </div>

    </footer>

  );

}

export default Footer;