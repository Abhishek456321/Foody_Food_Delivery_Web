import React from "react";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../../cartContext/CartContext";

const CustomerProtectedRoute = ({ children }) => {
  const { token } = useCart();
  if (token) {
    return children;
  } else {
    return <Navigate to="/"></Navigate>;
  }
};

export default CustomerProtectedRoute;
