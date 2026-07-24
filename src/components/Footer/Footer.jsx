import { 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaLinkedinIn 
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
  return (
    <footer className="footer">

      <div className="section-container footer-top">

        <div className="footer-column company">
          <Logo />
          <p>
            Discover unforgettable destinations, curated travel experiences,
            and exclusive holiday packages around the world.
          </p>

          <div className="social-icons">
            
            <a href="#"
               aria-label="Facebook" >
              <FaFacebookF size={20} />
            </a>

            <a href="#"
               aria-label="Instagram" >
              <FaInstagram size={20} />
            </a>

            <a href="#"
               aria-label="Twitter" >
              <FaTwitter size={20} />
            </a>

            <a href="#"
               aria-label="LinkedIn" >
              <FaLinkedinIn size={20} />
            </a>

          </div>

        </div>

        <div className="footer-links-wrapper">
            <div className="footer-column">
            <h3>Quick Links</h3>

            <ul>

                <li><a href="/" aria-label="Home" >Home</a></li>
                <li><a href="/destinations" aria-label="Destinations" >Destinations</a></li>
                <li><a href="/packages" aria-label="Packages" >Packages</a></li>
                <li><a href="/about" aria-label=" About" >About</a></li>
                <li><a href="/contact" aria-label="Contact" >Contact</a></li>

            </ul>

            </div>

            <div className="footer-column">
            <h3>Popular Destinations</h3>

            <ul>

                <li>Bali</li>
                <li>Santorini</li>
                <li>Dubai</li>
                <li>Tokyo</li>
                <li>Maldives</li>

            </ul>

            </div>
        </div>
        
        <div className="footer-column">
          <h3>Contact</h3>

          <ul className="contact-list">

            <li>
              <MapPin size={18} />
              Karachi, Pakistan
            </li>

            <li>
              <Mail size={18} />
              <a href="mailto:my222231@gmail.com" aria-label="my222231@gmail.com" >
                  my222231@gmail.com
              </a>
            </li>

            <li>
              <Phone size={18} />
              <a href="tel:+923023621694"  aria-label="+92 302 3621694" >
                  +92 302 3621694
              </a>            
            </li>

          </ul>

        </div>

      </div>

      <div className="footer-bottom section-container">

        <p>
          © 2026 TravelGo. All Rights Reserved.
        </p>

        <button className="back-to-top">
          <ArrowUp size={18} />
          Back to Top
        </button>

      </div>

    </footer>
  );
}

export default Footer;