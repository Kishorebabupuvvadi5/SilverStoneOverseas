import React, { useEffect, useRef, useState } from "react";
import "./Offers.css";

const offers = [
  {
    title: "Free Flight Ticket ✈️",
    desc: "USA Admissions",
    date: "Apr 1 – May 15",
  },
  {
    title: "50% IELTS Coaching 🎯",
    desc: "UK & Canada",
    date: "Limited Time",
  },
  {
    title: "Application Fee Waiver 💰",
    desc: "Australia Universities",
    date: "Till June 30",
  },
];

function Offers() {
  const sliderRef = useRef();
  const [active, setActive] = useState(0);

  /* AUTO SLIDE */
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3500);

    return () => clearInterval(interval);
  }, [active]);

  /* SCROLL */
  const scrollToIndex = (index) => {
    const slider = sliderRef.current;
    const child = slider.children[index];

    if (child) {
      slider.scrollTo({
        left:
          child.offsetLeft -
          slider.offsetWidth / 2 +
          child.offsetWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const handleNext = () => {
    const next = (active + 1) % offers.length;
    setActive(next);
    scrollToIndex(next);
  };


  return (
    <section className="offers-section">

      <h3 className="offers-title">🔥🔥 Exclusive Offers 🔥🔥</h3>

      {/* SLIDER */}
      <div className="offers-wrapper">

        <div className="offers-slider" ref={sliderRef}>
          {offers.map((offer, i) => (
            <div
              key={i}
              className={`offer-card ${i === active ? "active" : ""}`}
              onClick={() => {
                setActive(i);
                scrollToIndex(i);
              }}
            >
              <div className="glass-bg"></div>

              <h5>{offer.title}</h5>
              <p>{offer.desc}</p>
              <span>{offer.date}</span>
            </div>
          ))}
        </div>

      </div>

      {/* DOTS */}
      <div className="dots">
        {offers.map((_, i) => (
          <span
            key={i}
            className={i === active ? "dot active" : "dot"}
            onClick={() => {
              setActive(i);
              scrollToIndex(i);
            }}
          ></span>
        ))}
      </div>

    </section>
  );
}

export default Offers;