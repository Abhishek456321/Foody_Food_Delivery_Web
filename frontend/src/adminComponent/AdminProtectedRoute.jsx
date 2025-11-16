import React from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("admin_token");
  if (!token) {
    toast.warning("please login.");
  }
  if (token) {
    return children;
  } else {
    return <Navigate to="/foody-admin" />;
  }
};

export default AdminProtectedRoute;
