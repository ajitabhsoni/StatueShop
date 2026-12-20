import { Navigate } from "react-router-dom";

// AdminRoute.jsx
import { useAuth } from "../context/AuthContext";
export default function AdminRoute({ children }) {
  const { user } = useAuth();
  return user?.role === "admin" ? children : <Navigate to="/" replace />;
}