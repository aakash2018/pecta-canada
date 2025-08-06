import * as React from "react";
import { Navigate } from "react-router";
import { getUserRole } from "./../utils/auth";

export interface IRoleRouteProps {
  allowedRoles: string[];
  children: React.ReactNode;
}

export default function RoleRoute({ allowedRoles, children }: IRoleRouteProps) {
  const role = getUserRole();

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorised" replace />;
  }

  return children;
}
