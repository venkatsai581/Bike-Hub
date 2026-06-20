/*
====================================================
bikeReducer.js
----------------------------------------------------
Purpose:
Manage global bike state.

Concepts:
✔ useReducer
✔ CRUD Operations
====================================================
*/

function bikeReducer(
  state,
  action
) {

  switch (action.type) {

    case "ADD_BIKE":
      return [
        ...state,
        action.payload
      ];

    case "DELETE_BIKE":
      return state.filter(
        (bike) =>
          bike.id !==
          action.payload
      );

    case "UPDATE_BIKE":
      return state.map(
        (bike) =>
          bike.id ===
          action.payload.id
            ? action.payload
            : bike
      );

    default:
      return state;
  }
}

export default bikeReducer;