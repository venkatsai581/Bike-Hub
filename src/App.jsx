/*
====================================================
App.jsx
----------------------------------------------------
Purpose:
1. Main component of application
2. Contains all application routes
3. Navbar and Footer remain common
====================================================
*/

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Bikes from "./pages/Bikes";
import BikeDetails from "./pages/BikeDetails";
import Compare from "./pages/Compare";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Accessories from "./pages/Accessories";
import NotFound
from "./pages/NotFound";

import Services from "./pages/services/Services";
import Maintenance from "./pages/services/Maintenance";
import Insurance from "./pages/services/Insurance";
import AccessoriesService from "./pages/services/AccessoriesService";

function App() {
  return (
    <>
      {/* Common Navbar */}
      <Navbar />

      {/* Application Routes */}
      <Routes>
  <Route path="/" element={<Home />} />

  <Route path="/about" element={<About />} />

  <Route path="/bikes" element={<Bikes />} />

  <Route
    path="/bikes/:id"
    element={<BikeDetails />}
  />

  <Route
    path="/compare"
    element={<Compare />}
  />

  <Route
    path="/contact"
    element={<Contact />}
  />

  <Route
    path="/dashboard"
    element={<Dashboard />}
  />

  <Route
    path="/profile"
    element={<Profile />}
  />

  <Route
    path="/accessories"
    element={<Accessories />}
  />

  {/* Nested Routes */}
  <Route
    path="/services"
    element={<Services />}
  >
    <Route
      path="maintenance"
      element={<Maintenance />}
    />

    <Route
      path="insurance"
      element={<Insurance />}
    />

    <Route
      path="accessories"
      element={<AccessoriesService />}
    />
  </Route>

  {/* 404 Route - Keep Last */}
  <Route
    path="*"
    element={<NotFound />}
  />
</Routes>
      {/* Common Footer */}
      <Footer />
    </>
  );
}

export default App;