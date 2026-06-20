import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter
} from "react-router-dom";

import App from "./App";
import "./index.css";

import BikeProvider
from "./context/BikeContext";

import ThemeProvider
from "./context/ThemeContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>

   <ThemeProvider>
  <BikeProvider>

    <BrowserRouter>
      <App />
    </BrowserRouter>

  </BikeProvider>
</ThemeProvider>

  </React.StrictMode>
);