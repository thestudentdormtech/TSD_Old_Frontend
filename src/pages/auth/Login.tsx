import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../api/auth";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await login(email, password);

    if (!res.success || !res.user) {
      setError("Invalid email or password");
      setLoading(false);
      return;
    }

    localStorage.setItem("tsd_user", JSON.stringify(res.user));

    if (res.user.role === "provider") {
      navigate("/provider/dashboard", { replace: true });
    } else if (res.user.role === "admin") {
      navigate("/admin/dashboard", { replace: true });
    } else {
      navigate("/", { replace: true });
    }

    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(135deg, #002060 0%, rgb(14, 59, 119) 100%)",
      }}
    >
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">
        {/* Brand */}
        <h1 className="text-center text-3xl font-extrabold mb-2 text-[#0e3b77]">
          The Student Dorm
        </h1>
        <p className="text-center text-sm text-gray-500 mb-6">
          Welcome back! Please sign in to continue
        </p>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded-lg bg-red-100 text-red-700 px-4 py-2 text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-[#0e3b77] mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#0e3b77] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#f99f53]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0e3b77] mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-[#0e3b77] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#f99f53]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#0e3b77] py-3 font-semibold text-white transition-all hover:bg-[#f99f53] hover:text-[#002060] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer links */}
        <div className="mt-6 text-center">
          <Link
            to="/register"
            className="text-sm font-semibold text-[#f99f53] hover:underline"
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
