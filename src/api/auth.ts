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
  // 1️⃣ Backend login (role check, admin/provider logic)
  const res = await fetch(
    "https://tsd-backend-wxzv.onrender.com/api/auth/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }
  );

  if (!res.ok) {
    return { success: false };
  }

  const data = await res.json();

  // 2️⃣ ALSO create Supabase session (CRITICAL)
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Supabase sign-in failed:", error);
    return { success: false };
  }

  return data;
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
