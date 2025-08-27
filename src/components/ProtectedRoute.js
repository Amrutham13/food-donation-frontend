import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles = [] }) {
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";
  const userRole = localStorage.getItem("userRole");

  if (!isAuthenticated) {
    // User not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    // User logged in but does not have permission / role
    return <Navigate to="/login" replace />;
  }
  
  // User authorized, render children components
  return children;
}

export default ProtectedRoute;
