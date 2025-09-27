// src/pages/HomePage.jsx
import React from "react";
import { Link } from "react-router-dom";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";
import heroImage from "../components/assets/hero-bg.jpeg"; // تأكد من إضافة صورة في مجلد src/assets

const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      {/* Hero Section with Background Image */}
      <section
        className="text-center text-white d-flex align-items-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh"
        }}
      >
        <div className="container" data-aos="fade-down">
          <h1 className="display-3 fw-bold">Welcome to Dern Support</h1>
          <p className="lead mb-4">
            Fast, Reliable, and Professional IT Repair Services for Your Devices.
          </p>
          <Link to="/repair-request/new" className="btn btn-light btn-lg shadow">
            Submit a Repair Request
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 text-dark" data-aos="fade-up">Why Choose Dern Support?</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center" data-aos="zoom-in">
              <i className="bi bi-tools display-4 text-primary mb-3"></i>
              <h5 className="fw-bold">Expert Technicians</h5>
              <p>Our skilled professionals can diagnose and repair all kinds of device issues.</p>
            </div>
            <div className="col-md-4 text-center" data-aos="zoom-in" data-aos-delay="100">
              <i className="bi bi-speedometer display-4 text-success mb-3"></i>
              <h5 className="fw-bold">Fast Service</h5>
              <p>Quick turnaround for minimal downtime. We value your time.</p>
            </div>
            <div className="col-md-4 text-center" data-aos="zoom-in" data-aos-delay="200">
              <i className="bi bi-shield-check display-4 text-danger mb-3"></i>
              <h5 className="fw-bold">Secure & Trusted</h5>
              <p>Your data and devices are safe with us. Trusted by hundreds of clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Extra Contact Options */}
      <section className="py-5 text-center">
        <div className="container" data-aos="fade-up">
          <h2 className="mb-3">Other Ways to Reach Us</h2>
          <p className="mb-4">We offer multiple channels to make it easier for you to contact us.</p>
          <div className="row justify-content-center">
            <div className="col-md-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <i className="bi bi-envelope-fill display-5 text-primary mb-2"></i>
                  <h6>Email Support</h6>
                  <p>support@dern.com</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <i className="bi bi-telephone-fill display-5 text-success mb-2"></i>
                  <h6>Call Us</h6>
                  <p>+1 800 123 4567</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow border-0">
                <div className="card-body">
                  <i className="bi bi-chat-dots-fill display-5 text-info mb-2"></i>
                  <h6>Live Chat</h6>
                  <p>Chat with us 24/7 from the dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Section */}
      <section className="bg-primary text-white py-5" data-aos="fade-in">
        <div className="container text-center">
          <h2 className="mb-3">Need help or have a question?</h2>
          <p className="mb-4">We're here to assist you. Reach out to us now!</p>
          <Link to="/contact" className="btn btn-light btn-lg">
            Contact Us
          </Link>
        </div>
      </section>

      
    </>
  );
};

export default HomePage;
