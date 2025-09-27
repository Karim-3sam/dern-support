// src/pages/CustomerDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";

const CustomerDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    AOS.init({ duration: 1000 });

    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };

    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/repair-requests", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRequests(res.data);
      } catch (err) {
        console.error("Failed to fetch requests:", err);
        setError("Failed to load your repair requests.");
      }
    };

    fetchUser();
    fetchRequests();
  }, []);

  return (
    <div className="container py-5" style={{ minHeight: "100vh" }}>
      <div className="text-center mb-5" data-aos="fade-down">
        <h1 className="fw-bold text-primary">Your Dashboard</h1>
        <p className="text-muted">Track your submitted repair requests</p>
      </div>

      {user && (
        <div className="card shadow-sm mb-4" data-aos="fade-up">
          <div className="card-body">
            <h5 className="card-title text-info"><i className="bi bi-person-circle me-2"></i>Your Info</h5>
            <p className="card-text"><strong>Name:</strong> {user.name}</p>
            <p className="card-text"><strong>Email:</strong> {user.email}</p>
          </div>
        </div>
      )}

      <h3 className="mb-3" data-aos="fade-up">Repair Requests</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {requests.length === 0 ? (
        <p className="text-muted">No repair requests found.</p>
      ) : (
        <div className="table-responsive" data-aos="fade-up">
          <table className="table table-bordered table-hover align-middle shadow-sm">
            <thead className="table-primary text-center">
              <tr>
                <th>Device Type</th>
                <th>Issue</th>
                <th>Service Type</th>
                <th>Status</th>
                <th>Submitted On</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td>{req.device_type}</td>
                  <td>{req.issue_description}</td>
                  <td className="text-capitalize">{req.service_type}</td>
                  <td>
                    <span className={`badge ${
                      req.status === "pending"
                        ? "bg-warning text-dark"
                        : req.status === "in_progress"
                        ? "bg-info"
                        : "bg-success"
                    }`}>
                      {req.status.replace("_", " ")}
                    </span>
                  </td>
                  <td>{new Date(req.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
