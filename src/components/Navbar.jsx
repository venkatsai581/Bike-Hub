/*
====================================================
Navbar.jsx
----------------------------------------------------
Purpose:
1. Display navigation menu
2. Mobile hamburger menu
3. Responsive on all devices
Concepts:
✔ useState
✔ Conditional Rendering
✔ Routing
====================================================
*/

import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/Navbar.css";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">

        {/* Logo */}
        <h2 className="logo">
          Venkat-BikeHub
        </h2>

        {/* Desktop Menu */}
        <ul
          className={
            menuOpen
              ? "nav-links active"
              : "nav-links"
          }
        >
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/bikes">Bikes</Link>
          </li>

          <li>
            <Link to="/services">
              Services
            </Link>
          </li>

          <li>
            <Link to="/compare">
              Compare
            </Link>
          </li>

          <li>
            <Link to="/dashboard">
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/contact">
              Contact
            </Link>
          </li>

          <li>
            <Link to="/profile">
              Profile
            </Link>
          </li>

        <li>
          <Link to="/accessories">
            Accessories
           </Link>
        </li>
      </ul>
      
        {/* Mobile Button */}
        <button
          className="menu-btn"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;