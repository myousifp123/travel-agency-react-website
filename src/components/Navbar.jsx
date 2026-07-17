import { NavLink } from "react-router-dom";
import { useState } from "react";

import "./Navbar.css";
import Logo from "./Logo";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <nav className="navbar">

      <Logo />
        <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
        >
            ☰
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>

            <NavLink to="/">Home</NavLink>
            <NavLink to="/destinations">Destinations</NavLink>
            <NavLink to="/packages">Packages</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/login">Login</NavLink>

        </div>

    </nav>
  );
}

export default Navbar;