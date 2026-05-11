import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import ScrollToSection from "../utils/ScrollToSection";

function PublicLayout() {
  return (
    <>
      <Navbar />
      <ScrollToSection />    
        <Outlet />
    </>
  );
}

export default PublicLayout;