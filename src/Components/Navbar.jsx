import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import './Navbar.css';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';

const Navbar = () => {
  const { wishlist } = useWishlist();
  const { cartCount } = useCart();

  const {
    user,
    logout,
    authLoading,
    isAuthenticated,
    isAdmin
  } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const navClass = ({ isActive }) =>
    `nav-link${isActive ? ' active' : ''}`;

  if (authLoading) {
    return null;
  }

  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container">

        {/* Logo */}
        <NavLink className="navbar-brand" to="/home">
          <img
            src="/white-india.png"
            alt="Logo"
            className="navbar-logo"
          />
        </NavLink>

        {/* Mobile Toggle */}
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

        {/* Navigation Links */}
        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNav"
        >
          <ul className="navbar-nav">

            <li className="nav-item">
              <NavLink to="/home" end className={navClass}>
                HOME
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/home/about" className={navClass}>
                ABOUT US
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/home/shop" className={navClass}>
                SHOP
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/home/gallery" className={navClass}>
                GALLERY
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/home/contact" className={navClass}>
                CONTACT US
              </NavLink>
            </li>

            {isAuthenticated && (
              <li className="nav-item">
                <NavLink to="/home/orders" className={navClass}>
                  ORDER LIST
                </NavLink>
              </li>
            )}

          </ul>
        </div>

        {/* Icons */}
        <div className="icon-group d-flex align-items-center">

          {/* Wishlist */}
          <NavLink
            to="/home/wishlist"
            className="nav-icon-link me-3 position-relative"
            aria-label="Wishlist"
          >
            <i className="bi bi-heart"></i>

            {wishlist.length > 0 && (
              <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">
                {wishlist.length}
              </span>
            )}
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/home/cart"
            className="nav-icon-link me-3 position-relative"
            aria-label="Cart"
          >
            <i className="bi bi-cart"></i>

            {cartCount > 0 && (
              <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">
                {cartCount}
              </span>
            )}
          </NavLink>

          {/* User Dropdown */}
          <div className="dropdown">

            <button
              className="btn nav-icon-link dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="User menu"
            >
              <i className="bi bi-person-circle"></i>
            </button>

            <ul className="dropdown-menu dropdown-menu-end">

              {isAuthenticated ? (
                <>
                  <li>
                    <span className="dropdown-item-text">
                      Hi, {user?.name}
                    </span>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  {isAdmin && (
                    <li>
                      <NavLink
                        className="dropdown-item"
                        to="/admin/adminhome"
                      >
                        <i className="bi bi-speedometer2 me-2"></i>
                        Admin Panel
                      </NavLink>
                    </li>
                  )}

                  {/* Change Password */}
                  <li>
                    <NavLink
                      className="dropdown-item"
                      to="/home/change-password"
                    >
                      <i className="bi bi-shield-lock me-2"></i>
                      Change Password
                    </NavLink>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  {/* Logout */}
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NavLink className="dropdown-item" to="/">
                      Login
                    </NavLink>
                  </li>

                  <li>
                    <NavLink className="dropdown-item" to="/register">
                      Register
                    </NavLink>
                  </li>
                </>
              )}

            </ul>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;