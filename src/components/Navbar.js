import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assests/Logo.jpeg";
import "./Navbar.css";
import ConsultationModal from "../pages/ConsultationModal";

function Navbar() {
  const location = useLocation();
  const [active, setActive] = useState(location.pathname);
  const [openModal, setOpenModal] = useState(false);

  const underlineRef = useRef(null);
  const navRefs = useRef({});

  const setRef = (path, el) => {
    if (el) navRefs.current[path] = el;
  };

  /* ================= SCROLL ACTIVE (Landing Page) ================= */
  useEffect(() => {
    const sections = ["home", "about", "services", "success", "contact"];

    const handleScroll = () => {
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const offset = el.offsetTop - 120;
          if (window.scrollY >= offset) {
            current = id;
          }
        }
      });

      const pathMap = {
        home: "/",
        about: "/about",
        services: "/services",
        success: "/success-stories",
        contact: "/contact",
      };

      setActive(pathMap[current]);
    };

    if (location.pathname === "/") {
      window.addEventListener("scroll", handleScroll);
      handleScroll();
    } else {
      setActive(location.pathname);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  /* ================= UNDERLINE ANIMATION ================= */
  useEffect(() => {
    const el = navRefs.current[active];
    if (el && underlineRef.current) {
      underlineRef.current.style.width = `${el.offsetWidth}px`;
      underlineRef.current.style.left = `${el.offsetLeft}px`;
    }
  }, [active]);

  /* ================= FORCE SCROLL TOP ================= */
  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

 
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg navbar-glass px-4 sticky-top ${scrolled ? "navbar-scrolled" : ""}`}>
      {/* LOGO */}
      <Link className="navbar-brand" to="/" onClick={handleHomeClick}>
        <img src={Logo} alt="Logo" className="logo" />
      </Link>

      <button
        className="navbar-toggler"
        data-bs-toggle="collapse"
        data-bs-target="#nav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">

        <ul className="navbar-nav mx-auto position-relative">

          <li>
            <Link
              ref={(el) => setRef("/", el)}
              className={`nav-link ${active === "/" ? "active-link" : ""}`}
              to="/"
              onClick={handleHomeClick}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              ref={(el) => setRef("/about", el)}
              className={`nav-link ${active === "/about" ? "active-link" : ""}`}
              to="/about"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              ref={(el) => setRef("/services", el)}
              className={`nav-link ${active === "/services" ? "active-link" : ""}`}
              to="/services"
            >
              Services
            </Link>
          </li>

          <li>
            <Link
              ref={(el) => setRef("/study-destinations", el)}
              className={`nav-link ${active === "/study-destinations" ? "active-link" : ""}`}
              to="/study-destinations"
            >
              Destinations
            </Link>
          </li>

          <li>
            <Link
              ref={(el) => setRef("/universities", el)}
              className={`nav-link ${active === "/universities" ? "active-link" : ""}`}
              to="/universities"
            >
              Universities
            </Link>
          </li>

          <li>
            <Link
              ref={(el) => setRef("/success-stories", el)}
              className={`nav-link ${active === "/success-stories" ? "active-link" : ""}`}
              to="/success-stories"
            >
              Success Stories
            </Link>
          </li>

          <li>
            <Link
              ref={(el) => setRef("/contact", el)}
              className={`nav-link ${active === "/contact" ? "active-link" : ""}`}
              to="/contact"
            >
              Contact Us
            </Link>
          </li>

          {/* 🔥 UNDERLINE */}
          <span className="nav-underline" ref={underlineRef}></span>

        </ul>

        {/* RIGHT SIDE */}
        <div className="d-flex gap-2">
          <Link to="/login" className="btn btn-outline-primary">
            Login
          </Link>

          <button
  className="btn btn-primary-custom text-white"
  onClick={() => setOpenModal(true)}
>
  Book Consultation
</button>
        </div>

      </div>
      <ConsultationModal
  open={openModal}
  onClose={() => setOpenModal(false)}
/>
    </nav>
  );
}

export default Navbar;