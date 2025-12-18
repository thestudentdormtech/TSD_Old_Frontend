import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProviderRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const { role, loading } = useAuth();

  if (loading) return null;

  if (role !== "provider") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
