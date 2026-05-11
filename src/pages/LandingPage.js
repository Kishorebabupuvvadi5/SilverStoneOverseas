import React from "react";

import Home from "./Home";
import About from "./About";
import Services from "./Services";
import SuccessStories from "./SuccessStories";
import Contact from "./Contact";

function LandingPage() {
  return (
    <>
      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="success">
        <SuccessStories />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
}

export default LandingPage;