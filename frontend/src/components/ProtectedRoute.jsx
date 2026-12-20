import { Navigate } from "react-router-dom";

// ProtectedRoute.jsx

import { useAuth } from "../context/AuthContext";
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user?.token ? children : <Navigate to="/login" replace />;
}