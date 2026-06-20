/*
====================================================
BikeDetails.jsx
----------------------------------------------------
Concepts:
✔ useParams
✔ Dynamic Routing
====================================================
*/

import { useParams } from
"react-router-dom";

import bikes from
"../data/bikes";

function BikeDetails() {
  const { id } =
    useParams();

  const bike =
    bikes.find(
      (bike) =>
        bike.id === Number(id)
    );

  if (!bike) {
    return (
      <div
        className="container page"
      >
        <h1>
          Bike Not Found
        </h1>
      </div>
    );
  }

  return (
    <section
      className="container page"
    >
      <h1>{bike.name}</h1>

      <br />

      <img
        src={bike.image}
        alt={bike.name}
        style={{
          maxWidth: "500px",
          borderRadius: "20px"
        }}
      />

      <br />

      <h2>
        Category :
        {" "}
        {bike.category}
      </h2>

      <h2>
        Price :
        {" "}
        ₹{bike.price}
      </h2>

      <h2>
        Mileage :
        {" "}
        {bike.mileage}
      </h2>

      <h2>
        Engine :
        {" "}
        {bike.engine}
      </h2>

      <br />

      <p>
        {bike.description}
      </p>
    </section>
  );
}

export default BikeDetails;