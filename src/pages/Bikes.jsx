/*
====================================================
Bikes.jsx
----------------------------------------------------
Purpose:
Display all bikes.

Concepts:
✔ useState
✔ List Rendering
✔ Conditional Rendering
✔ useSearchParams
====================================================
*/

import { useState } from "react";
import {
  useSearchParams
} from "react-router-dom";

import bikes from "../data/bikes";
import BikeCard from "../components/BikeCard";
import SearchBar from "../components/SearchBar";

import "../styles/Bikes.css";

function Bikes() {
  const [search, setSearch] =
    useState("");

  const [searchParams,
    setSearchParams] =
    useSearchParams();

  const category =
    searchParams.get("type") ||
    "All";

  const filteredBikes =
    bikes.filter((bike) => {
      const matchesSearch =
        bike.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        bike.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <section className="bikes-page">

      <div className="container">

        <h1>
          Explore Our Bikes
        </h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {/* Category Filters */}

        <div className="filters">

          <button
            onClick={() =>
              setSearchParams({})
            }
          >
            All
          </button>

          <button
            onClick={() =>
              setSearchParams({
                type: "Sports"
              })
            }
          >
            Sports
          </button>

          <button
            onClick={() =>
              setSearchParams({
                type: "Cruiser"
              })
            }
          >
            Cruiser
          </button>

          <button
            onClick={() =>
              setSearchParams({
                type: "Electric"
              })
            }
          >
            Electric
          </button>

        </div>

        {/* Conditional Rendering */}

        {filteredBikes.length ===
        0 ? (
          <h2>
            No Bikes Found
          </h2>
        ) : (
          <div
            className="bike-grid"
          >
            {filteredBikes.map(
              (bike) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                />
              )
            )}
          </div>
        )}

      </div>

    </section>
  );
}

export default Bikes;