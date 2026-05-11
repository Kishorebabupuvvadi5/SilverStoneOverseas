import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">Silver Stone</h2>

      <nav>

        <p className="menu-title">Main</p>
        <NavLink to="/admin">Dashboard</NavLink>

        <p className="menu-title">Leads</p>
        <NavLink to="/admin/contact">Contact Requests</NavLink>
        <NavLink to="/admin/consultations">Consultations</NavLink>
        <NavLink to="/admin/students">Registered Students</NavLink>

        <p className="menu-title">Academics</p>
        <NavLink to="/admin/academic">Academic Manager</NavLink>

        <p className="menu-title">Content</p>
        <NavLink to="/admin/countries">Countries</NavLink>
        <NavLink to="/admin/universities">Universities</NavLink>
        <NavLink to="/admin/stories">Success Stories</NavLink>
        <NavLink to="/admin/offers">Offers</NavLink>

        <p className="menu-title">System</p>
        <NavLink to="/admin/users">Admin Users</NavLink>
        <NavLink to="/admin/settings">Settings</NavLink>

      </nav>

    </div>
  );
}

export default Sidebar;