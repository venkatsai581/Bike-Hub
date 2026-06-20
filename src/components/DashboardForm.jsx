/*
====================================================
DashboardForm.jsx
----------------------------------------------------
Purpose:
Form to add new bikes.

Concepts:
✔ useState
✔ Form Validation
✔ Props
✔ Image Upload
====================================================
*/

import { useState } from "react";

function DashboardForm({ addBike }) {
  /*
  ==========================================
  Form States
  ==========================================
  */

  const [name, setName] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [mileage, setMileage] =
    useState("");

  const [engine, setEngine] =
    useState("");

  const [image, setImage] =
    useState("");

  /*
  ==========================================
  Form Submit
  ==========================================
  */

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (
      !name ||
      !category ||
      !price ||
      !mileage ||
      !engine
    ) {
      alert(
        "Please fill all fields."
      );
      return;
    }

    // Create Bike Object
    const newBike = {
      id: Date.now(),
      name,
      category,
      price,
      mileage,
      engine,
      image
    };

    // Send data to Dashboard
    addBike(newBike);

    // Reset Form
    setName("");
    setCategory("");
    setPrice("");
    setMileage("");
    setEngine("");
    setImage("");
  };

  return (
    <form
      className="dashboard-form"
      onSubmit={handleSubmit}
    >
      {/* Bike Name */}
      <input
        type="text"
        placeholder="Bike Name"
        value={name}
        onChange={(e) =>
          setName(
            e.target.value
          )
        }
      />

      {/* Category */}
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      />

      {/* Price */}
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(
            e.target.value
          )
        }
      />

      {/* Mileage */}
      <input
        type="text"
        placeholder="Mileage"
        value={mileage}
        onChange={(e) =>
          setMileage(
            e.target.value
          )
        }
      />

      {/* Engine */}
      <input
        type="text"
        placeholder="Engine"
        value={engine}
        onChange={(e) =>
          setEngine(
            e.target.value
          )
        }
      />

      {/* Upload Image */}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file =
            e.target.files[0];

          if (file) {
            setImage(
              URL.createObjectURL(
                file
              )
            );
          }
        }}
      />

      {/* Image Preview */}
      {image && (
        <div className="preview-box">
          <img
            src={image}
            alt="Preview"
          />
        </div>
      )}

      {/* Submit Button */}
      <button type="submit">
        Add Bike
      </button>
    </form>
  );
}

export default DashboardForm;