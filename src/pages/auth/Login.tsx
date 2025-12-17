import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login, getMe } from "../../api/auth";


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

        try {
            const res = await login(email, password);

            if (!res?.success || !res.user) {
                setError("Invalid email or password");
                setLoading(false);
                return;
            }

            // ✅ STORE SESSION
            localStorage.setItem(
                "tsd_user",
                JSON.stringify({
                    id: res.user.id,
                    email: res.user.email,
                    role: res.user.role,
                })
            );

            console.log("✅ Logged in:", res.user);

            // ✅ REDIRECT ONCE
            if (res.user.role === "provider") {
                navigate("/provider/dashboard", { replace: true });
            } else if (res.user.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate("/", { replace: true });
            }

        } catch (err) {
            console.error(err);
            setError("Login failed");
        } finally {
            setLoading(false);
        }
    };



    return (
        <div
            style={{
                background: "#002060",
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: 16,
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: 420,
                    background: "#ffffff",
                    borderRadius: 14,
                    padding: 28,
                    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
                }}
            >
                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: 20,
                        color: "rgb(14, 59, 119)",
                        fontSize: "1.6rem",
                        fontWeight: 700,
                    }}
                >
                    The Student Dorm
                </h1>

                {error && (
                    <p
                        style={{
                            color: "red",
                            fontSize: "0.85rem",
                            background: "#ffe6e6",
                            padding: 8,
                            borderRadius: 6,
                            marginBottom: 10,
                        }}
                    >
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{
                            width: "100%",
                            padding: 10,
                            borderRadius: 8,
                            border: "1px solid rgb(14, 59, 119)",
                            marginTop: 6,
                            marginBottom: 16,
                        }}
                    />

                    <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                            width: "100%",
                            padding: 10,
                            borderRadius: 8,
                            border: "1px solid rgb(14, 59, 119)",
                            marginTop: 6,
                            marginBottom: 16,
                        }}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: "100%",
                            padding: 12,
                            border: "none",
                            borderRadius: 8,
                            background: "rgb(14, 59, 119)",
                            color: "#ffffff",
                            fontSize: "1rem",
                            fontWeight: 600,
                            cursor: "pointer",
                            opacity: loading ? 0.7 : 1,
                        }}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <Link
                    to="/register"
                    style={{
                        display: "block",
                        textAlign: "center",
                        marginTop: 12,
                        color: "rgb(249, 159, 83)",
                        fontWeight: 600,
                        textDecoration: "none",
                    }}
                >
                    Create an account
                </Link>
            </div>
        </div>
    );
}
