import React from "react";
import Sidebar from "../pages/Admin/Sidebar";
import "./AdminLayout.css";

function AdminLayout({ children }) {
  return (
    <div className="admin-layout">

      <Sidebar />

      <div className="main-content">

        {/* TOPBAR */}
        <div className="topbar">
          <input placeholder="Search..." />
          <div className="profile">Admin</div>
        </div>

        {/* PAGE CONTENT */}
        <div className="page-content">
          {children}
        </div>

      </div>
    </div>
  );
}

export default AdminLayout;