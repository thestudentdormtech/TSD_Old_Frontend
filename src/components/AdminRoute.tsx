import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }: { children: JSX.Element }) {
  const { role, loading } = useAuth();

  if (loading) return null;

  if (role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
