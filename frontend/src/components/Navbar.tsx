// Shows the shared auth state and lets visitors navigate or log out from any page.
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

// Render app links and switch between Login and Logout based on shared authentication state.
function Navbar() {
  // Keep the mobile menu's open state local because no other component needs to control it.
  const [isExpanded, setIsExpanded] = useState(false);
  const { user, logout } = useAuth();

  // Close the collapsed navigation after a link or logout action is chosen.
  const closeMenu = () => setIsExpanded(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light foodie-navbar">
      <div className="container-fluid px-3 px-lg-4">
        <NavLink className="navbar-brand foodie-navbar-brand" to="/" onClick={closeMenu}>
          <span className="foodie-navbar-logo" aria-hidden="true">
            <img src="/foodiehub-logo.png" alt="" />
          </span>
          <span className="foodie-navbar-name">
            Foodie<span className="foodie-navbar-name-accent">Hub</span>
          </span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="foodie-navbar-links"
          aria-expanded={isExpanded}
          aria-label="Toggle navigation"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          className={`collapse navbar-collapse${isExpanded ? " show" : ""}`}
          id="foodie-navbar-links"
        >
          <div className="navbar-nav ms-lg-auto foodie-navbar-actions">
            <NavLink
              className={({ isActive }) => `nav-link foodie-nav-pill${isActive ? " active" : ""}`}
              to="/restaurants"
              onClick={closeMenu}
            >
              <svg
                className="foodie-navbar-link-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 10h18v11H3z" />
                <path d="m4 10 1-6h14l1 6" />
                <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
                <path d="M9 21v-6h6v6" />
              </svg>
              Restaurants
            </NavLink>
            <NavLink
              className={({ isActive }) => `nav-link foodie-nav-pill${isActive ? " active" : ""}`}
              to="/checkout"
              onClick={closeMenu}
            >
              <svg
                className="foodie-navbar-link-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 3h14v18H5z" />
                <path d="M9 8h6M9 12h6M9 16h4" />
                <path d="m14 18 2 2 4-4" />
              </svg>
              Checkout
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                `nav-link foodie-nav-pill foodie-nav-pill-cart${isActive ? " active" : ""}`
              }
              to="/cart"
              onClick={closeMenu}
            >
              <svg
                className="foodie-navbar-link-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.6h9.9a2 2 0 0 0 2-1.6L22 7H5" />
                <circle cx="9" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
              Cart
            </NavLink>
            {user ? (
              <button
                className="nav-link foodie-nav-pill foodie-nav-logout"
                type="button"
                onClick={() => {
                  // Clear shared authentication state and dismiss the mobile menu together.
                  logout();
                  closeMenu();
                }}
              >
                Logout
              </button>
            ) : (
              <NavLink
                className={({ isActive }) =>
                  `nav-link foodie-nav-pill${isActive ? " active" : ""}`
                }
                to="/login"
                onClick={closeMenu}
              >
                <svg
                  className="foodie-navbar-link-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
                </svg>
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
