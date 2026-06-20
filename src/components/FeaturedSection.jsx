/*
====================================================
FeaturedSection.jsx
----------------------------------------------------
Displays featured bikes.

Concepts:
✔ List Rendering
✔ map()
✔ Components
====================================================
*/

import bikes from "../data/bikes";
import BikeCard from "./BikeCard";

import "../styles/FeaturedSection.css";

function FeaturedSection() {
  return (
    <section className="featured">

      <div className="container">

        <h2>
          Featured Bikes
        </h2>

        <div className="bike-grid">

          {bikes.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedSection;