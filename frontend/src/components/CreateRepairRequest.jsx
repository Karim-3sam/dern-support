// src/pages/CreateRepairRequest.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

const CreateRepairRequest = () => {
  const [deviceType, setDeviceType] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [serviceType, setServiceType] = useState("on-site");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:8000/api/repair-requests",
        {
          device_type: deviceType,
          issue_description: issueDescription,
          service_type: serviceType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      setSuccess("✅ Repair request created successfully.");
      setDeviceType("");
      setIssueDescription("");
      setServiceType("on-site");
    } catch (err) {
      if (err.response?.data?.errors) {
        const errors = err.response.data.errors;
        const firstError = Object.values(errors)[0][0];
        setError(firstError);
      } else {
        setError("❌ Failed to create repair request.");
      }
    }
  };

  return (
    <div className="container py-5" style={{ minHeight: "100vh" }}>
      <div className="row justify-content-center">
        <div className="col-md-8" data-aos="fade-up">
          <div className="card shadow border-0">
            <div className="card-body p-5">
              <h2 className="text-center text-primary fw-bold mb-4" data-aos="fade-down">
                <i className="bi bi-wrench-adjustable-circle-fill me-2"></i>Create Repair Request
              </h2>

              {error && (
                <div className="alert alert-danger" data-aos="fade">
                  {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success" data-aos="fade">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3" data-aos="fade-right">
                  <label className="form-label">Device Type</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., Laptop, Smartphone"
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3" data-aos="fade-left">
                  <label className="form-label">Issue Description</label>
                  <textarea
                    className="form-control"
                    placeholder="Describe the issue with the device"
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    rows="4"
                    required
                  />
                </div>

                <div className="mb-4" data-aos="zoom-in">
                  <label className="form-label">Service Type</label>
                  <select
                    className="form-select"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    required
                  >
                    <option value="on-site">On-site</option>
                    <option value="delivery">Delivery</option>
                  </select>
                </div>

                <div className="d-grid" data-aos="zoom-in-up">
                  <button type="submit" className="btn btn-primary btn-lg shadow">
                    <i className="bi bi-send-fill me-2"></i>Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRepairRequest;
