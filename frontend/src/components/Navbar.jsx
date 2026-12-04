
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, User } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("access");

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("role");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <BriefcaseBusiness size={28} />
        <span>
          Job<span className="logo-highlight">Sphere</span>
        </span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/jobs">Find Jobs</Link>
        <Link to="/companies">Companies</Link>
        <Link to="/about">About Us</Link>
      </div>

      <div className="navbar-actions">
        {token ? (
          <button
            className="login-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              <User size={17} /> Login
            </Link>

            <Link to="/register" className="signup-btn">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
