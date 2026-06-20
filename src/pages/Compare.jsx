/*
====================================================
Compare.jsx
----------------------------------------------------
Purpose:
1. Compare two bikes side by side
2. Display bike images
3. Display Price, Mileage and Engine
4. Allow user to select any two bikes

Concepts Used:
✔ useState
✔ List Rendering
✔ Conditional Rendering
✔ Responsive UI
====================================================
*/

import { useState } from "react";
import bikes from "../data/bikes";
import "../styles/Compare.css";

function Compare() {

  /*
  ====================================================
  Store selected bike ids
  Default:
  First bike = bikes[0]
  Second bike = bikes[1]
  ====================================================
  */
  const [bike1Id, setBike1Id] =
    useState(bikes[0].id);

  const [bike2Id, setBike2Id] =
    useState(bikes[1].id);

  /*
  ====================================================
  Find complete bike object
  from selected ids
  ====================================================
  */
  const bike1 = bikes.find(
    (bike) =>
      bike.id === Number(bike1Id)
  );

  const bike2 = bikes.find(
    (bike) =>
      bike.id === Number(bike2Id)
  );

  return (
    <section className="compare-page">

      <div className="container">

        {/* Page Title */}
        <h1 className="compare-title">
          Compare Premium Bikes
        </h1>

        {/* =====================
            Bike Selection
        ====================== */}
        <div className="select-container">

          {/* First Bike */}
          <select
            className="bike-select"
            value={bike1Id}
            onChange={(e) =>
              setBike1Id(
                Number(e.target.value)
              )
            }
          >
            {bikes.map((bike) => (
              <option
                key={bike.id}
                value={bike.id}
              >
                {bike.name}
              </option>
            ))}
          </select>

          {/* Second Bike */}
          <select
            className="bike-select"
            value={bike2Id}
            onChange={(e) =>
              setBike2Id(
                Number(e.target.value)
              )
            }
          >
            {bikes.map((bike) => (
              <option
                key={bike.id}
                value={bike.id}
              >
                {bike.name}
              </option>
            ))}
          </select>

        </div>

        {/* =====================
            Bike Images
        ====================== */}
        <div className="compare-images">

          <div className="image-card">
            <img
              src={bike1.image}
              alt={bike1.name}
            />

            <h3>{bike1.name}</h3>
          </div>

          <div className="image-card">
            <img
              src={bike2.image}
              alt={bike2.name}
            />

            <h3>{bike2.name}</h3>
          </div>

        </div>

        {/* =====================
            Comparison Table
        ====================== */}
        <div className="table-wrapper">

          <table className="compare-table">

            <thead>

              <tr>
                <th>Feature</th>
                <th>{bike1.name}</th>
                <th>{bike2.name}</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Price</td>
                <td>{bike1.price}</td>
                <td>{bike2.price}</td>
              </tr>

              <tr>
                <td>Mileage</td>
                <td>{bike1.mileage}</td>
                <td>{bike2.mileage}</td>
              </tr>

              <tr>
                <td>Engine</td>
                <td>{bike1.engine}</td>
                <td>{bike2.engine}</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default Compare;