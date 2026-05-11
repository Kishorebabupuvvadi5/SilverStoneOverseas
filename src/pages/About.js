import React from "react";

import "./About.css";

function About() {
  return (
    <>

      <div className="about-container">

        {/* HERO */}
        <div className="about-hero text-center">
          <h1>About Us</h1>
          <p>
            We help students achieve their dream of studying abroad
            with expert guidance and personalized support.
          </p>
        </div>

        {/* WHO WE ARE */}
        <div className="section">
          <h3 className="section-title">Who We Are</h3>
          <p className="section-text">
            We are a dedicated overseas education consultancy focused on helping
            students find the right path to study abroad.
          </p>
          <p className="section-text">
            From selecting the right country and university to guiding you through
            applications and visa processes, we provide complete support at every step.
          </p>
        </div>

        {/* MISSION & VISION */}
        <div className="row mt-5 align-items-stretch">

          <div className="col-md-6 mb-3 d-flex">
            <div className="card about-card text-center w-100">
              <h4>Our Mission</h4>
              <p>
                To simplify the study abroad journey and provide honest,
                transparent guidance to students.
              </p>
            </div>
          </div>

          <div className="col-md-6 mb-3 d-flex">
            <div className="card about-card text-center w-100">
              <h4>Our Vision</h4>
              <p>
                To become a trusted partner for students worldwide in achieving
                their global education goals.
              </p>
            </div>
          </div>

        </div>

        {/* WHY CHOOSE US */}
        <div className="section mt-5">
          <h3 className="section-title">Why Choose Us</h3>

          <div className="row mt-4">

            <div className="col-md-3 col-6 mb-3">
              <div className="card choose-card">🎯 Experienced Consultants</div>


            </div>

            <div className="col-md-3 col-6 mb-3">
              <div className="card choose-card">🤝 Personalized Support</div>
            </div>

            <div className="col-md-3 col-6 mb-3">

              <div className="card choose-card">📈 High Visa Success</div>
            </div>

            <div className="col-md-3 col-6 mb-3">
              <div className="card choose-card">🎓 100+ Universities</div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}

export default About;