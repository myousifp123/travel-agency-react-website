import { NavLink } from "react-router-dom";
import { useState } from "react";

import "./Navbar.css";
import Logo from "../Logo";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <Logo />
        <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
        >
            {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>

            <NavLink to="/" onClick={() => setMenuOpen(false)}>   
                Home 
            </NavLink>
            <NavLink to="/destinations" onClick={() => setMenuOpen(false)}>
                Destinations
            </NavLink>
            <NavLink to="/packages" onClick={() => setMenuOpen(false)}>
                Packages
            </NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                About
            </NavLink>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
            </NavLink>
            <NavLink to="/login" onClick={() => setMenuOpen(false)}>
                Login
            </NavLink>

        </div>

    </nav>
  );
}

export default Navbar;