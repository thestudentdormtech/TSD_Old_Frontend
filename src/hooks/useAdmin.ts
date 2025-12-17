import { useEffect, useState } from "react";

export default function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const val = localStorage.getItem("tsd_admin_auth");
    setIsAdmin(val === "true");
  }, []);

  return { isAdmin };
}