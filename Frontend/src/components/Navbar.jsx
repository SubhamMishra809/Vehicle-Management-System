import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../Context/Context";

const Navbar = () => {
  const { user, logout, isAdmin } = useApp();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/home">
          <span className="brand-icon">🚗</span>
          <span className="brand-text">VehicleRent</span>
        </Link>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>

        {/* Home for everyone */}
        <li>
          <Link
            to="/home"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
        </li>

        {/* User Menu */}
        {user && !isAdmin && (
          <li>
            <Link
              to="/my-bookings"
              onClick={() => setMenuOpen(false)}
            >
              My Bookings
            </Link>
          </li>
        )}

        {/* Admin Menu */}
        {isAdmin && (
          <>
            <li>
              <Link
                to="/admin/dashboard"
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                to="/admin/manage-vehicles"
                onClick={() => setMenuOpen(false)}
              >
                Manage Vehicles
              </Link>
            </li>

            <li>
              <Link
                to="/admin/bookings"
                onClick={() => setMenuOpen(false)}
              >
                All Bookings
              </Link>
            </li>

            <li>
              <Link
                to="/admin/users"
                onClick={() => setMenuOpen(false)}
              >
                Users
              </Link>
            </li>

            <li>
              <Link
                to="/admin/create-admin"
                onClick={() => setMenuOpen(false)}
              >
                Create Admin
              </Link>
            </li>
          </>
        )}

        {/* Logged In */}
        {user ? (
          <>
            <li>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
              >
                Profile
              </Link>
            </li>

            <li>
              <button
                className="btn-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                className="btn-register"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;