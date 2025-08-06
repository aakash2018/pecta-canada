import * as React from "react";
import { isAuthenticated } from "../utils/auth";
import { Navigate, useLocation } from "react-router";

export interface IProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: IProtectedRouteProps) {
  const location = useLocation();
  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  } else {
    return children;
  }
}
