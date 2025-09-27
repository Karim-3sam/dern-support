import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4 pb-2">
      <div className="container text-center text-md-start">
        <div className="row">
          {/* Brand and Description */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-primary">Dern Support</h5>
            <p className="small">
              Your trusted tech repair partner. We provide fast and reliable device repair services with customer satisfaction as our priority.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h6 className="text-uppercase fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white text-decoration-none">Home</Link></li>
              <li><Link to="/contact" className="text-white text-decoration-none">Contact Us</Link></li>
              
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-4 mb-4">
            <h6 className="text-uppercase fw-bold">Connect With Us</h6>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" className="text-white fs-5"><FaFacebook /></a>
              <a href="#" className="text-white fs-5"><FaTwitter /></a>
              <a href="#" className="text-white fs-5"><FaInstagram /></a>
              <a href="mailto:support@dern.com" className="text-white fs-5"><FaEnvelope /></a>
            </div>
          </div>
        </div>

        <hr className="border-top border-light" />
        <div className="text-center small">
          &copy; {new Date().getFullYear()} Dern Support. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
