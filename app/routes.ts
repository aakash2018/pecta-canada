import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "pages/login.tsx"),
  route("register", "pages/register.tsx"),
  route("unauthorised", "pages/unauthorised.tsx"),
  layout("pages/layout.tsx", [
    route("dashboard", "pages/dashboard.tsx"),
    route("profile", "pages/profile.tsx"),
  ]),
] satisfies RouteConfig;
