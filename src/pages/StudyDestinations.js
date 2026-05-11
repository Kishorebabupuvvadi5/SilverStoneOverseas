import React from "react";
import { useNavigate } from "react-router-dom";
import "./StudyDestinations.css";

const countries = [
  {
    name: "USA",
    img: "https://flagcdn.com/w320/us.png",
    universities: "4000+",
  },
  {
    name: "UK",
    img: "https://flagcdn.com/w320/gb.png",
    universities: "300+",
  },
  {
    name: "Canada",
    img: "https://flagcdn.com/w320/ca.png",
    universities: "200+",
  },
  {
    name: "Australia",
    img: "https://flagcdn.com/w320/au.png",
    universities: "150+",
  },
  {
    name: "Germany",
    img: "https://flagcdn.com/w320/de.png",
    universities: "100+",
  },
  {
    name: "Ireland",
    img: "https://flagcdn.com/w320/ie.png",
    universities: "50+",
  },
];

function StudyDestinations() {
  const navigate = useNavigate();

  return (
    <section className="countries-section">
      <div className="container text-center">

        <h2 className="title">Study Destinations</h2>
        <p className="subtitle">Choose Your Future 🌍</p>

        <p className="desc">
          Explore top countries, universities, and opportunities tailored to your goals.
        </p>

        <button
          className="btn explore-btn text-white"
          onClick={() => navigate("/universities")}
        >
          Explore Universities →
        </button>

        <div className="row mt-5 g-4">
          {countries.map((country, index) => (
            <div className="col-md-4" key={index}>

              <div
                className="country-card"
                onClick={() =>
                  navigate(`/universities?country=${country.name}`)
                }
              >

                {/* FLAG */}
                <div className="flag-circle">
                  <img src={country.img} alt={country.name} />
                </div>

                {/* TITLE */}
                <h5 className="country-name">{country.name}</h5>

                {/* STATS */}
                <div className="country-stats">
                  <span>{country.universities} Universities</span>
                </div>

                {/* HOVER OVERLAY */}
                <div className="card-overlay">
                  View Universities →
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default StudyDestinations;