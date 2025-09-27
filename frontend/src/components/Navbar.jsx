import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import AdminShortcut from "./AdminShortcut";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNavbar(currentScrollY < lastScrollY || currentScrollY < 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top transition-navbar ${
        showNavbar ? "navbar-visible" : "navbar-hidden"
      }`}
      data-aos="fade-down"
    >
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary fs-3" to="/">
          Dern<span className="text-dark">Support</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center gap-2">
            <li className="nav-item" data-aos="fade-right">
              <Link className="nav-link text-dark fw-medium" to="/">Home</Link>
            </li>
            <li className="nav-item" data-aos="fade-right" data-aos-delay="100">
              <Link className="nav-link text-dark fw-medium" to="/contact">Contact</Link>
            </li>
            <li className="nav-item" data-aos="fade-right" data-aos-delay="200">
              <Link className="nav-link text-dark fw-medium" to="/repair-request/new">Repair Request</Link>
            </li>
            <li className="nav-item" data-aos="fade-right" data-aos-delay="300">
              <Link className="nav-link text-dark fw-medium" to="/customer/dashboard">Dashboard</Link>
            </li>
            <li>
            <AdminShortcut />
            </li>
            
        
    
            

            {token ? (
              <>
                <li className="nav-item" data-aos="zoom-in" data-aos-delay="400">
                  <span className="nav-link text-primary fw-semibold">
                    <i className="bi bi-person-circle me-1"></i> {user?.name}
                  </span>
                </li>
                <li className="nav-item" data-aos="zoom-in" data-aos-delay="500">
                  <button onClick={handleLogout} className="btn btn-sm btn-outline-danger">
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item" data-aos="zoom-in" data-aos-delay="400">
                  <Link className="btn btn-sm btn-primary" to="/login">Login</Link>
                </li>
                <li className="nav-item" data-aos="zoom-in" data-aos-delay="500">
                  <Link className="btn btn-sm btn-outline-primary" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
