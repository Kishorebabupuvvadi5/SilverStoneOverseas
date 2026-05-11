import React, { useState } from "react";
import "./Services.css";

const services = [
  {
    icon: "🎯",
    title: "Career Counseling",
    desc: "Expert guidance to choose the right course & career path.",
    details:
      "We provide personalized counseling sessions to understand your strengths, interests, and career goals to help you choose the right path.",
  },
  {
    icon: "🎓",
    title: "University Selection",
    desc: "Find the best universities based on your profile.",
    details:
      "We shortlist universities based on your academic background, budget, and career goals ensuring best-fit options.",
  },
  {
    icon: "📄",
    title: "Application Assistance",
    desc: "Complete help with applications and documentation.",
    details:
      "From SOPs to LORs, we guide you through every step of the application process with precision.",
  },
  {
    icon: "✈️",
    title: "Visa Guidance",
    desc: "Step-by-step visa process with high success rate.",
    details:
      "We prepare you for interviews and documentation ensuring high visa approval success.",
  },
  {
    icon: "📚",
    title: "IELTS Coaching",
    desc: "Get trained to achieve your target band score.",
    details:
      "Expert trainers help you crack IELTS with structured preparation and mock tests.",
  },
  {
    icon: "💰",
    title: "Scholarships & Loans",
    desc: "Financial support options for your education.",
    details:
      "We assist in finding scholarships and guide you through education loan processes.",
  },
];

function Services() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="services-section">
      <div className="container text-center">

        <h2 className="services-title">Our Services</h2>
        <p className="services-subtitle">
          End-to-End Guidance for Your Study Abroad Journey
        </p>

        {/* SERVICES */}
        <div className="row g-4 mt-4">
          {services.map((service, index) => (
            <div className="col-md-4" key={index}>
              <div
                className="service-card"
                onClick={() => setSelected(service)}
              >
                <div className="service-icon">{service.icon}</div>
                <h5>{service.title}</h5>
                <p>{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* WHY SECTION */}
        <div className="why-section">
          <h5 className="why-title">Why Choose Our Services</h5>

          <div className="why-row">
            {[
              "Experienced Consultants",
              "Personalized Support",
              "High Visa Success Rate",
              "End-to-End Support",
              "Transparent Process",
            ].map((item, i) => (
              <div className="why-pill" key={i}>
                {item}
              </div>
            ))}
          </div>
        </div>

      </div>

   
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>

          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            {/* CLOSE ICON */}
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            <div className="modal-icon">{selected.icon}</div>

            <h4>{selected.title}</h4>

            <p>{selected.details}</p>

            {/* ACTION BUTTONS */}
            <div className="modal-actions">

              <a href="/consultation" className="btn btn-primary-custom">
                Book Consultation
              </a>

            </div>

          </div>

        </div>
      )}
    </section>
  );
}

export default Services;