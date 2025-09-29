import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import { getAuthToken } from "../helpers/localStorage.jsx";

const ProtectedRoute = ({ children, isPublic }) => {
  const token = getAuthToken();
  console.log("The token", token);
  const location = useLocation();
  if (!token && !isPublic) {
    console.log("first1");
    return <Navigate to="/login" replace />;
  }
  // if (token && isPublic) {
  //   return <Navigate to="/dashboard" replace />;
  // }

  return !isPublic ? (
    <div>
      <Navbar />
      <div>{children}</div>
    </div>
  ) : (
    <>{children}</>
  );
};

export default ProtectedRoute;
