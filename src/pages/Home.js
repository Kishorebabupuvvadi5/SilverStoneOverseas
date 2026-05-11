import React from "react";
import CountUp from "react-countup";
import Offers from "./Offers";
import heroBg from "../assests/Hero.png";
import "./Home.css";

function Home() {
  return (
    <>
      <section
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(245,247,250,0.88), rgba(227,242,253,0.88)),url(${heroBg})`,
        }}
      >

        {/* GLOW EFFECT */}
        <div className="glow glow1"></div>
        <div className="glow glow2"></div>

        <div className="container text-center hero-content">

          <h1 className="hero-title">
            Turn Your Dream of <span>Studying Abroad</span> into Reality 🌍
          </h1>

          <p className="hero-subtitle">
            From choosing the right university to getting your visa approved,
            we guide you at every step of your journey.
          </p>

          {/* BUTTONS */}
          <div className="hero-buttons">

            <a href="/consultation" className="btn btn-primary-custom btn-lg">
              Book Free Consultation
            </a>

            <a href="/RegisterNow" className="btn btn-outline-custom btn-lg">
              Apply Now
            </a>

          </div>

          {/* STATS */}
          <div className="hero-stats">

            <div>
              <h3><CountUp end={5000} duration={3} />+</h3>
              <p>Students Guided</p>
            </div>

            <div>
              <h3><CountUp end={50} duration={3} />+</h3>
              <p>Universities</p>
            </div>

            <div>
              <h3><CountUp end={98} duration={3} />%</h3>
              <p>Visa Success</p>
            </div>

          </div>

        </div>
      </section>

      {/* OFFERS SLIDER */}
      <Offers />
    </>
  );
}

export default Home;