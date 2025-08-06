import * as React from "react";
import { Outlet } from "react-router";
import ProtectedRoute from "~/protectedRoute/ProtectedRoute";
import RoleRoute from "~/protectedRoute/RoleRoute";

export interface ILayoutProps {}

export default function Layout(props: ILayoutProps) {
  return (
    <React.StrictMode>
      <ProtectedRoute>
        <RoleRoute allowedRoles={["admin", "USER"]}>
          <div className="layout-container">
            <main className="main-content">
              <Outlet />
            </main>
          </div>
        </RoleRoute>
      </ProtectedRoute>
    </React.StrictMode>
  );
}
