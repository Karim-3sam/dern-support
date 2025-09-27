import React from "react";
import { Link } from "react-router-dom";

const AdminShortcut = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  // Check if user is admin
  if (!user || user.role !== "admin") return null;

  return (
    <div className="text-center my-4">
      <Link to="/admin/dashboard" className="btn btn-outline-primary">
        Go to Admin Dashboard
      </Link>
    </div>
  );
};

export default AdminShortcut;
