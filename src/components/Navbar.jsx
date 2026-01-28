import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo / Brand */}
      <div className="navbar-left">
        <h1 className="logo">WeatherPro 🌤️</h1>
      </div>

      {/* Navigation Links */}
      <div className="navbar-center">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/forecast" className="nav-link">
          Forecast
        </NavLink>
        <NavLink to="/alerts" className="nav-link">
          Alerts
        </NavLink>
        <NavLink to="/about" className="nav-link">
          About
        </NavLink>
        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search city..."
          className="search-input"
        />
        <NavLink to="/login" className="btn login-btn">
          Login
        </NavLink>
        <NavLink to="/signup" className="btn signup-btn">
          Sign Up
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
