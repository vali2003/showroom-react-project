import React from "react";
import { Link, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = ({ darkMode, setDarkMode }) => {
  const location = useLocation();

  return (
    <nav
      className={`navbar navbar-expand-lg shadow-sm ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
      }`}
    >
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          Admin Dashboard
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link
                to="/dash"
                className={`nav-link ${location.pathname === "/dash" ? "active" : ""}`}
              >
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/product"
                className={`nav-link ${location.pathname === "/product" ? "active" : ""}`}
              >
                All
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/mobile"
                className={`nav-link ${location.pathname === "/mobile" ? "active" : ""}`}
              >
                Mobile
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/bike"
                className={`nav-link ${location.pathname === "/bike" ? "active" : ""}`}
              >
                Bikes
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/auto"
                className={`nav-link ${location.pathname === "/auto" ? "active" : ""}`}
              >
                Autos
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/manage-products" className="btn btn-primary ms-3">
                Manage Products
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/chart" className="btn btn-primary ms-3">
                Chart
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/checkout" className="btn btn-primary ms-3">
                checkout
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/order-success" className="btn btn-primary ms-3">
               order-success
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/order-history" className="btn btn-primary ms-3">
               order-history
              </Link>
            </li>
          </ul>

          {/* Right Side: Dark/Light Toggle + Avatar */}
          <div className="d-flex align-items-center gap-3">
            <button
              className={`btn ${darkMode ? "btn-light" : "btn-dark"} btn-sm`}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Admin"
              className="rounded-circle border border-light"
              style={{ width: "40px", height: "40px" }}
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
