const API_BASE = "https://tsd-backend-wxzv.onrender.com";

/* ======================
   LOGIN
====================== */
export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  return res.json();
}

/* ======================
   REGISTER
====================== */
export async function register(
  email: string,
  password: string,
  role: "student" | "provider"
) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password, role }),
  });

  if (!res.ok) {
    throw new Error("Registration failed");
  }

  return res.json();
}

/* ======================
   GET CURRENT USER
====================== */
export async function getMe() {
  const res = await fetch(`${API_BASE}/api/auth/me`, {
    credentials: "include",
  });

  if (!res.ok) return null;
  return res.json();
}
