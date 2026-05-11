import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* Layout */
import PublicLayout from "./layouts/PublicLayout";

/* Pages */
import LandingPage from "./pages/LandingPage";
import StudyDestinations from "./pages/StudyDestinations";
import Universities from "./pages/Universities";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* PUBLIC */}
        <Route element={<PublicLayout />}>

          {/* Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Scroll routes */}
          <Route path="/about" element={<LandingPage />} />
          <Route path="/services" element={<LandingPage />} />
          <Route path="/success-stories" element={<LandingPage />} />
          <Route path="/contact" element={<LandingPage />} />

          {/* Separate pages */}
          <Route path="/study-destinations" element={<StudyDestinations />} />
          <Route path="/universities" element={<Universities />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;