import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const NavBar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-navbar shadow-sm">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src="/armdev-logo.svg" alt="ARM.DEV" width={32} height={32} className="me-2" />
          <span className="fw-bold">ARM.DEV</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/courses">
                Courses
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>

            {user && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/dashboard">
                  Dashboard
                </NavLink>
              </li>
            )}

            {/* Admin dropdown */}
            {user?.role === 'admin' && (
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle"
                  id="adminDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ cursor: 'pointer' }}
                >
                  Admin
                </span>
                <ul className="dropdown-menu" aria-labelledby="adminDropdown">
                  <li>
                    <NavLink className="dropdown-item" to="/dashboard/manage-users">
                      Manage Users
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/dashboard/analytics">
                      Analytics
                    </NavLink>
                  </li>
                </ul>
              </li>
            )}

            {/* Instructor dropdown (includes admin) */}
            {(user?.role === 'instructor' || user?.role === 'admin') && (
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle"
                  id="instructorDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ cursor: 'pointer' }}
                >
                  Instructor
                </span>
                <ul className="dropdown-menu" aria-labelledby="instructorDropdown">
                  <li>
                    <NavLink className="dropdown-item" to="/dashboard/create-course">
                      Create Course
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/dashboard/manage-courses">
                      Manage Courses
                    </NavLink>
                  </li>
                </ul>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2">
            {!user ? (
              <>
                <NavLink className="btn btn-outline-primary" to="/login">
                  Login
                </NavLink>
                <NavLink className="btn btn-primary" to="/register">
                  Register
                </NavLink>
              </>
            ) : (
              <>
                <span className="text-muted me-2">{user.name}</span>
                <button className="btn btn-outline-secondary" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
