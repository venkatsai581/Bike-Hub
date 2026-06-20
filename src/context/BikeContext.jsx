/*
====================================================
BikeContext.jsx
----------------------------------------------------
Purpose:
Global bike management.

Concepts:
✔ Context API
✔ useReducer
====================================================
*/

import {
  createContext,
  useReducer
} from "react";

import bikesData from "../data/bikes";
import bikeReducer from "../reducer/bikeReducer";

export const BikeContext =
  createContext();

function BikeProvider({
  children
}) {

const storedBikes =
  JSON.parse(
    localStorage.getItem("bikes")
  );

const savedBikes =
  storedBikes &&
  storedBikes.length > 0
    ? storedBikes
    : bikesData;

  const [bikes, dispatch] =
    useReducer(
      bikeReducer,
      savedBikes
    );

  return (
    <BikeContext.Provider
      value={{
        bikes,
        dispatch
      }}
    >
      {children}
    </BikeContext.Provider>
  );
}

export default BikeProvider;