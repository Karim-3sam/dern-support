import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, requiredRole = null }) => {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")); // assuming you store user as JSON

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // لو مطلوب رول معين وتحققنا منه
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
