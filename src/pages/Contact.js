import React, { useState, useEffect, useRef } from "react";
import "./Contact.css";
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaInstagram, FaTwitter, FaFacebook, FaYoutube, FaLinkedin
} from "react-icons/fa";

const branches = [
  {
    name: "Hyderabad",
    address: "Madhapur, HITEC City, Hyderabad",
    phone: "+91 98765 43210",
    map: "https://www.google.com/maps?q=Hyderabad&output=embed",
  },
  {
    name: "Ongole",
    address: "Main Road, Ongole",
    phone: "+91 91234 56789",
    map: "https://www.google.com/maps?q=Ongole&output=embed",
  },
  {
    name: "Guntur",
    address: "Arundelpet, Guntur",
    phone: "+91 90123 45678",
    map: "https://www.google.com/maps?q=Guntur&output=embed",
  },
];

function ContactUs() {
  const [activeMap, setActiveMap] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  /* AUTO SLIDE */
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveMap((prev) => (prev + 1) % branches.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused]);

  /* SWIPE HANDLERS */
  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;

    if (diff > 50) {
      // swipe left
      setActiveMap((prev) => (prev + 1) % branches.length);
    } else if (diff < -50) {
      // swipe right
      setActiveMap((prev) =>
        prev === 0 ? branches.length - 1 : prev - 1
      );
    }
  };

  return (
    <section className="contact-wrapper">

      <div className="contact-row">

        {/* FORM */}
        <div className="contact-box">
          <h5>Get in Touch</h5>
          <input placeholder="Name" />
          <input placeholder="Email" />
          <input placeholder="Phone" />
          <textarea rows="3" placeholder="Message"></textarea>
          <button className="btn-primary-custom">
            Submit Inquiry
          </button>
        </div>



        {/* MAP SLIDER */}
        <div
          className="contact-box map-box"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >

          <div className="map-slider-container">

            <div
              className="map-track"
              style={{
                transform: `translateX(-${activeMap * 100}%)`
              }}
            >
              {branches.map((b, i) => (
                <div className="map-slide" key={i}>
                  <iframe src={b.map} title={b.name}></iframe>

                  <div className="map-info">
                    <h6>📍 {b.name}</h6>
                    <p>{b.address}</p>
                    <p>📞 {b.phone}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* DOTS */}
          <div className="dots">
            {branches.map((_, i) => (
              <span
                key={i}
                className={i === activeMap ? "dot active" : "dot"}
                onClick={() => setActiveMap(i)}
              ></span>
            ))}
          </div>

        </div>
        {/* CONTACT DETAILS */}
        <div className="contact-box">
          <h5>Contact Details</h5>

          <p><FaMapMarkerAlt className="loc" /> Hyderabad, India</p>
          <p><FaPhone className="phone" /> +91 XXXXX XXXXX</p>
          <p><FaEnvelope /> info@yourconsultancy.com</p>
          <p><FaClock /> Mon - Sat: 9 AM - 6 PM</p>

          <div className="social-row">
            <FaInstagram className="instagram" />
            <FaTwitter className="twitter" />
            <FaFacebook className="facebook" />
            <FaYoutube className="youtube" />
            <FaLinkedin className="linkedin" />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Silver Stone Overseas
      </div>

    </section>
  );
}

export default ContactUs;