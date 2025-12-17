import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();
// SUPER ADMIN LOGIN (full access)
if (password === "tsdsuper123") {
  localStorage.setItem("tsd_admin_role", "superadmin");
  navigate("/admin/dashboard");
  return;
}
  // ADMIN LOGIN
  if (password === "tsdadmin123") {
    localStorage.setItem("tsd_admin_role", "admin");
    navigate("/admin/dashboard");
    return;
  }

  // PROVIDER LOGIN
  if (password === "tsdprovider123") {
    localStorage.setItem("tsd_admin_role", "provider");
    navigate("/admin/provider");
    return;
  }

  // PARTNER LOGIN
  if (password === "tsdpartner123") {
    localStorage.setItem("tsd_admin_role", "partner");
    navigate("/admin/partners");
    return;
  }

  alert("Incorrect Password");
};


  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-[#002060]">
      <form
        onSubmit={handleLogin}
        className="w-[350px] bg-white/10 backdrop-blur-xl px-6 py-8 rounded-2xl shadow-xl border border-white/20 text-center"
      >
        <h1 className="text-2xl font-bold text-white mb-6">Admin Login</h1>

        <input
          type="password"
          className="w-full p-3 rounded-lg mb-4 bg-white text-black"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-blue-600 to-orange-400 shadow-lg hover:opacity-90 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
