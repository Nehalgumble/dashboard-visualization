import React from "react";
import "./Dashboard.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">My Dashboard</h2>
      <ul className="sidebar-menu">
        <li>Overview</li>
        <li>Analytics</li>
        <li>Reports</li>
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;
