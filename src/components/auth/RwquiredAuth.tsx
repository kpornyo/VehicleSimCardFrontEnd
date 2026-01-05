import React, { FC } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getUserRoles, isAuthenticated } from "utils/auth";

interface RwquiredAuthProps {
  allowRoles?: string[];
}
const RwquiredAuth: FC<RwquiredAuthProps> = ({ allowRoles }) => {
  const location = useLocation();
  const roles = getUserRoles();
  const token = localStorage.getItem("token");
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (allowRoles &&  !allowRoles.some(role =>roles.includes(role.toLowerCase()))) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }
  return <Outlet />;
};

export default RwquiredAuth;
