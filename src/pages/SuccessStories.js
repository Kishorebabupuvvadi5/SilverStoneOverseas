import React from "react";
import "./SuccessStories.css";

const stories = [
  {
    name: "Priya Sharma",
    country: "India ➝ UK",
    university: "University of Manchester",
    year: "2023",
    text: "Got admission with clear guidance and support.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Aakash Singh",
    country: "India ➝ USA",
    university: "Stanford University",
    year: "2022",
    text: "Smooth process from application to visa.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emily Li",
    country: "China ➝ AUS",
    university: "University of Sydney",
    year: "2024",
    text: "Scored high in IELTS with their help.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Ahmed Khan",
    country: "Pakistan ➝ Germany",
    university: "TU Munich",
    year: "2023",
    text: "Got scholarship + admission.",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Rahul Verma",
    country: "India ➝ Canada",
    university: "University of Toronto",
    year: "2022",
    text: "Visa approved without stress.",
    img: "https://randomuser.me/api/portraits/men/11.jpg",
  },
];

function SuccessStories() {
  return (
    <section className="timeline-wrapper">

      <h2 className="text-center mb-5">Success Journey</h2>

      {/* TIMELINE */}
      <div className="timeline">

        <div className="timeline-line"></div>

        {stories.map((s, i) => (
          <div className="timeline-item" key={i}>

            <div className="timeline-dot"></div>

            <div className="story-card">

              <img src={s.img} alt="" />

              <h6>{s.name}</h6>

              <p className="country">{s.country}</p>

              <p className="uni">{s.university}</p>

              <span className="year">{s.year}</span>

              <p className="text">{s.text}</p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default SuccessStories;