import supabase from "../supabaseClient";

export interface LoginResponse {
  success: boolean;
  user?: {
    id: string;
    email: string;
    role: "admin" | "provider" | "student";
  };
}

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  const isAdmin = email.endsWith("@tsd.com") && email.startsWith("admin");

  // =========================
  // ADMIN → BACKEND LOGIN
  // =========================
  if (isAdmin) {
    const res = await fetch(
      "https://tsd-backend-wxzv.onrender.com/api/auth/login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      }
    );

    if (!res.ok) return { success: false };

    const data = await res.json();

    // ALSO sync Supabase session
    await supabase.auth.signInWithPassword({ email, password });

    return data;
  }

  // =========================
  // PROVIDER / STUDENT → SUPABASE ONLY
  // =========================
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    console.error("Supabase login failed:", error);
    return { success: false };
  }

  // Role will be fetched from `profiles` by AuthContext
  return {
    success: true,
    user: {
      id: data.user.id,
      email: data.user.email!,
      role: "provider", // temp; AuthContext will overwrite
    },
  };
}



/* ======================
   REGISTER (SUPABASE)
====================== */
export async function register(
  email: string,
  password: string,
  role: "student" | "provider"
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role, // optional metadata
      },
    },
  });

  if (error) {
    console.error("Supabase signup error:", error.message);
    return { success: false, error: error.message };
  }

  // IMPORTANT:
  // data.user can be NULL if email confirmation is required
  return {
    success: true,
    needsEmailConfirmation: !data.session,
  };
}
