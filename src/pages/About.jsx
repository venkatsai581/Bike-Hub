/*
====================================================
About.jsx
----------------------------------------------------
Purpose:
Professional About Page for BikeHub

Features:
1. Hero Section
2. Company Information
3. Why Choose Us Cards
4. Statistics
5. Mission & Vision

Concepts:
✔ Components
✔ List Rendering
✔ Responsive Design
====================================================
*/

import aboutImage from "../assets/images/logo.jpg";
import "../styles/About.css";

function About() {
  const features = [
    "Genuine Premium Bikes",
    "24 x 7 Customer Support",
    "Insurance Assistance",
    "Accessories & Service Center",
  ];

  return (
    <section className="about-page">

      {/* Hero Section */}
      <div className="about-hero">

        <div className="about-content">

          <h1>
            About BikeHub
          </h1>

          <p>
            BikeHub Premium Showroom provides
            world-class motorcycles from leading
            brands. We are committed to offering
            high-quality bikes and exceptional
            customer service.
          </p>

        </div>

        <div className="about-image">
          <img
            src={aboutImage}
            alt="Bike Showroom"
          />
        </div>

      </div>

      {/* Why Choose Us */}
      <div className="container">

        <h2 className="section-title">
          Why Choose Us?
        </h2>

        <div className="features-grid">

          {features.map((item, index) => (
            <div
              key={index}
              className="feature-card"
            >
              <h3>✓</h3>
              <p>{item}</p>
            </div>
          ))}

        </div>

        {/* Statistics */}

        <div className="stats-grid">

          <div className="stat-box">
            <h2>5000+</h2>
            <p>Happy Customers</p>
          </div>

          <div className="stat-box">
            <h2>50+</h2>
            <p>Premium Models</p>
          </div>

          <div className="stat-box">
            <h2>10+</h2>
            <p>Top Brands</p>
          </div>

          <div className="stat-box">
            <h2>24 x 7</h2>
            <p>Support</p>
          </div>

        </div>

        {/* Mission & Vision */}

        <div className="mission-grid">

          <div className="mission-card">
            <h2>Our Mission</h2>

            <p>
              To provide premium motorcycles
              with excellent service and
              customer satisfaction.
            </p>
          </div>

          <div className="mission-card">
            <h2>Our Vision</h2>

            <p>
              To become India's most trusted
              motorcycle showroom by offering
              innovation and quality.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;