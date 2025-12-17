import { useState } from "react";
import { register } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"student" | "provider">("student");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        const res = await register(email, password, role);

        if (!res.success) {
            setError("Registration failed");
            return;
        }

        navigate("/login");
    }

    return (
        <div className="auth-box">
            <h1 className="brand-title">Create Your Account</h1>


            {error && <p className="message">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    minLength={8}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />

                <label>Role</label>
                <select
                    value={role}
                    onChange={e => setRole(e.target.value as any)}
                >
                    <option value="student">Student</option>
                    <option value="provider">Accommodation Provider</option>
                </select>

                <button className="btn-primary">Create Account</button>
            </form>
        </div>
    );
}
