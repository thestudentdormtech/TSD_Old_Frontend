import { Navigate } from "react-router-dom";

export default function ProviderRoute({
  children,
}: {
  children: JSX.Element;
}) {
  // 🔐 READ DIRECTLY FROM localStorage (SOURCE OF TRUTH)
  const raw = localStorage.getItem("tsd_user");

  if (!raw) {
    return <Navigate to="/login" replace />;
  }

  try {
    const parsed = JSON.parse(raw);

    if (parsed.role !== "provider") {
      return <Navigate to="/login" replace />;
    }

    return children;
  } catch {
    return <Navigate to="/login" replace />;
  }
}
