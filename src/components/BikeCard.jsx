/*
====================================================
BikeCard.jsx
----------------------------------------------------
Reusable card component.

Concepts:
✔ Props
✔ Reusability
✔ List Rendering
====================================================
*/

import { Link } from "react-router-dom";
import "../styles/BikeCard.css";

function BikeCard({ bike }) {
  return (
    <div className="bike-card">

      <img
        src={bike.image}
        alt={bike.name}
      />

      <div className="bike-info">

        <h3>{bike.name}</h3>

        <p>{bike.category}</p>

        <h4>
          ₹{bike.price}
        </h4>

        <Link
          to={`/bikes/${bike.id}`}
          className="details-btn"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default BikeCard;