import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

// Reads useAuthStore (not Convex directly) for the check, per the
// assignment's requirement. Redirects to /login when there's no token,
// otherwise renders whatever was passed in.
export default function ProtectedRoute({ children }) {
  const token = useAuthStore((s) => s.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}