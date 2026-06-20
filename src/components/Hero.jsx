/*
====================================================
Hero.jsx
----------------------------------------------------
Purpose:
1. Main landing section
2. Attract users
3. Display CTA buttons
4. Responsive design

Concepts:
✔ Components
✔ Props
✔ Images
====================================================
*/

import { Link } from "react-router-dom";
import heroBike from "../assets/images/hero-bike.jpg";

import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-container">

        {/* Left Side */}
        <div className="hero-content">

          <h1>
            Ride Beyond Limits
          </h1>

          <p>
            Discover Sports, Cruiser,
            Adventure and Electric Bikes
            from the world's leading brands.
          </p>

          <div className="hero-buttons">

            <Link
              to="/bikes"
              className="btn btn-primary"
            >
              Explore Bikes
            </Link>

            <Link
              to="/contact"
              className="btn btn-secondary"
            >
              Contact Us
            </Link>

          </div>
        </div>

        {/* Right Side */}
        <div className="hero-image">
          <img
            src={heroBike}
            alt="Hero Bike"
          />
        </div>

      </div>

    </section>
  );
}

export default Hero;