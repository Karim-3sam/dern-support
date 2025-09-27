// src/pages/ContactUs.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const ContactUs = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    try {
      await axios.post("http://localhost:8000/api/contact", form);
      setStatus("✅ Message sent successfully.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("❌ Failed to send message. Try again.");
    }
  };

  return (
    <div className="container py-5" style={{ minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-8" data-aos="fade-up">
          <div className="card shadow border-0">
            <div className="card-body p-5">
              <h2 className="mb-4 text-center text-primary fw-bold" data-aos="fade-down">
                <i className="bi bi-chat-dots-fill me-2"></i>Contact Us
              </h2>

              {status && (
                <div
                  className={`alert ${
                    status.startsWith("✅") ? "alert-success" : "alert-danger"
                  }`}
                  role="alert"
                  data-aos="fade"
                >
                  {status}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3" data-aos="fade-right">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3" data-aos="fade-left">
                  <label htmlFor="email" className="form-label">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3" data-aos="zoom-in">
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    className="form-control"
                    placeholder="Write your message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="d-grid" data-aos="zoom-in-up">
                  <button type="submit" className="btn btn-primary btn-lg shadow">
                    <i className="bi bi-send-fill me-2"></i>Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="text-center mt-5" data-aos="fade-up">
            <p className="text-muted">Or reach us at <strong>support@dern.com</strong></p>
            <p className="text-muted">Phone: <strong>+1 800 123 4567</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
