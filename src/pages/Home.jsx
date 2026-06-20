/*
====================================================
Home.jsx
----------------------------------------------------
Main landing page.

Concepts:
✔ Components
✔ Composition
====================================================
*/

import Hero from "../components/Hero";
import FeaturedSection from "../components/FeaturedSection";

import "../styles/Home.css";

function Home() {
  return (
    <>
      <Hero />

      <FeaturedSection />
    </>
  );
}

export default Home;