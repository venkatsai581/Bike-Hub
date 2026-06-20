/*
====================================================
Dashboard.jsx
----------------------------------------------------
Purpose:
Professional Admin Dashboard for BikeHub

Features:
1. Statistics Cards
2. Add New Bike Form
3. Search Bikes
4. Bike Inventory
5. Edit Bike Details
6. Delete Bike

Concepts:
✔ Context API
✔ useReducer
✔ CRUD Operations
✔ useState
✔ List Rendering
✔ Conditional Rendering
✔ Responsive Design
====================================================
*/

import {
  useContext,
  useState
} from "react";

import {
  BikeContext
} from "../context/BikeContext";

import DashboardForm
  from "../components/DashboardForm";

import useLocalStorage
  from "../hooks/useLocalStorage";

import "../styles/Dashboard.css";

function Dashboard() {

  /*
  ==========================================
  Getting Bikes from Context API
  ==========================================
  */
  const {
    bikes,
    dispatch
  } = useContext(BikeContext);

  /*
  ==========================================
  Save Bikes in Local Storage
  ==========================================
  */
  useLocalStorage(
    "bikes",
    bikes
  );

  /*
  ==========================================
  Search State
  ==========================================
  */
  const [search, setSearch] =
    useState("");

  /*
  ==========================================
  Filter Bikes
  ==========================================
  */
  const filteredBikes =
    bikes.filter((bike) =>
      bike.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  /*
  ==========================================
  Add Bike
  ==========================================
  */
  const addBike = (bike) => {
    dispatch({
      type: "ADD_BIKE",
      payload: bike
    });
  };

  /*
  ==========================================
  Delete Bike
  ==========================================
  */
  const deleteBike = (id) => {
    dispatch({
      type: "DELETE_BIKE",
      payload: id
    });
  };

  /*
  ==========================================
  Edit Bike
  ==========================================
  */
  const editBike = (bike) => {

    const newName =
      prompt(
        "Bike Name",
        bike.name
      );

    if (!newName) return;

    const newCategory =
      prompt(
        "Category",
        bike.category
      );

    if (!newCategory) return;

    const newPrice =
      prompt(
        "Price",
        bike.price
      );

    if (!newPrice) return;

    const newMileage =
      prompt(
        "Mileage",
        bike.mileage
      );

    if (!newMileage) return;

    const newEngine =
      prompt(
        "Engine",
        bike.engine
      );

    if (!newEngine) return;

    dispatch({
      type: "UPDATE_BIKE",
      payload: {
        ...bike,
        name: newName,
        category: newCategory,
        price: newPrice,
        mileage: newMileage,
        engine: newEngine
      }
    });
  };

  return (
    <section className="dashboard">

      <div className="container">

        {/* Dashboard Title */}
        <h1 className="dashboard-title">
          BikeHub Dashboard
        </h1>

        {/* Statistics Cards */}
        <div className="stats-grid">

          <div className="stat-card">
            <h2>
              {bikes.length}
            </h2>
            <p>
              Total Bikes
            </p>
          </div>

          <div className="stat-card">
            <h2>
  {
    [...new Set(
      bikes.map(
        (bike) => bike.category
      )
    )].length
  }
</h2>
            <p>
              Categories
            </p>
          </div>

          <div className="stat-card">
            <h2>
              24 x 7
            </h2>
            <p>
              Support
            </p>
          </div>

          <div className="stat-card">
            <h2>
              100+
            </h2>
            <p>
              Customers
            </p>
          </div>

        </div>

        {/* Add Bike Form */}
        <div className="dashboard-card">

          <h2>
            Add New Bike
          </h2>

          <DashboardForm
            addBike={addBike}
          />

        </div>

        {/* Inventory Section */}
        <div className="dashboard-card">

          <h2>
            Bike Inventory
          </h2>

          {/* Search Box */}
          <input
            className="search-box"
            type="text"
            placeholder="Search Bikes..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          {/* Conditional Rendering */}
          {filteredBikes.length === 0 ? (

            <p className="empty">
              No Bikes Found
            </p>

          ) : (

            <div className="inventory-grid">

              {filteredBikes.map(
                (bike) => (

                  <div
                    key={bike.id}
                    className="inventory-item"
                  >

                    {/* Bike Image */}
                    <img
                      src={
                        bike.image ||
                        "https://placehold.co/400x250?text=Bike"
                      }
                      alt={bike.name}
                    />

                    {/* Bike Details */}
                    <h3>
                      {bike.name}
                    </h3>

                    <p>
                      Category:
                      {" "}
                      {bike.category}
                    </p>

                    <p>
                      Price:
                      {" "}
                      ₹{bike.price}
                    </p>

                    <p>
                      Mileage:
                      {" "}
                      {bike.mileage}
                    </p>

                    <p>
                      Engine:
                      {" "}
                      {bike.engine}
                    </p>

                    {/* Buttons */}
                    <div className="btn-group">

                      <button
                        onClick={() =>
                          editBike(
                            bike
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteBike(
                            bike.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default Dashboard;