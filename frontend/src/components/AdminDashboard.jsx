import React, { useEffect, useState } from "react";
import axios from "axios";
import "aos/dist/aos.css";
import AOS from "aos";

const AdminDashboard = () => {
  const [repairRequests, setRepairRequests] = useState([]);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    AOS.init({ duration: 800 });
    fetchRepairs();
    fetchMessages();
  }, []);

  const fetchRepairs = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/repair-requests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRepairRequests(res.data);
    } catch (err) {
      setError("Failed to load repair requests");
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/admin/messages", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(res.data);
    } catch (err) {
      setError("Failed to load contact messages");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:8000/api/repair-requests/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRepairs();
    } catch (err) {
      setError("Failed to update status");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return "badge bg-warning text-dark";
      case "in_progress":
        return "badge bg-primary";
      case "completed":
        return "badge bg-success";
      default:
        return "badge bg-secondary";
    }
  };

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center fw-bold" data-aos="fade-down">Admin Dashboard</h1>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Repair Requests */}
      <section className="mb-5" data-aos="fade-up">
        <h3 className="mb-3">Repair Requests</h3>
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>User</th>
                <th>Device Type</th>
                <th>Issue</th>
                <th>Service Type</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {repairRequests.map((r) => (
                <tr key={r.id}>
                  <td>{r.user?.name || "N/A"}</td>
                  <td>{r.device_type}</td>
                  <td>{r.issue_description}</td>
                  <td>{r.service_type}</td>
                  <td>
                    <span className={getStatusBadge(r.status)}>{r.status}</span>
                  </td>
                  <td>
                    <select
                      className="form-select"
                      value={r.status}
                      onChange={(e) => handleStatusChange(r.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Contact Messages */}
      <section data-aos="fade-up" data-aos-delay="200">
        <h3 className="mb-3">Contact Messages</h3>
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Sent At</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.message}</td>
                  <td>{new Date(msg.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
