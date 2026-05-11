import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    const map = {
      "/about": "about",
      "/services": "services",
      "/success-stories": "success",
      "/contact": "contact",
    };

    const sectionId = map[location.pathname];

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [location]);

  return null;
}

export default ScrollToSection;