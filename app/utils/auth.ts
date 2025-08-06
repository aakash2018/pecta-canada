import { jwtDecode } from "jwt-decode";
export function isAuthenticated(): boolean | undefined {
  if (
    typeof window !== "undefined" &&
    typeof localStorage !== "undefined" &&
    localStorage.getItem("token") !== null
  ) {
    const token: any = JSON.parse(localStorage.getItem("token") || "{}");
    return !!token;
  }
  // return true;
}

export function getUserRole(): any {
  if (
    typeof window !== "undefined" &&
    typeof localStorage !== "undefined" &&
    localStorage.getItem("role") !== null
  ) {
    return JSON.parse(localStorage.getItem("role") as string) || "guest";
  }
  // return "user";
}

export function getUserIdFromToken(): any {
  const token = JSON.parse(localStorage.getItem("token") || "null");
  if (!token) return null;

  const decoded: any = jwtDecode(token);

  return decoded;
}
