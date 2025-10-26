import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h3>Welcome, User</h3>
      <div className="navbar-right">
        <button className="btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
