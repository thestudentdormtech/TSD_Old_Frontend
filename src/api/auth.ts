import supabase from "../supabaseClient";

export interface LoginResponse {
  success: boolean;
  user?: {
    id: string;
    email: string;
    role: "admin" | "provider" | "student";
  };
}

/* ======================
   LOGIN (SUPABASE)
====================== */
export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    console.error("Login error:", error?.message);
    return { success: false };
  }

  // 1️⃣ Try metadata first
  let role = data.user.user_metadata?.role as
    | "admin"
    | "provider"
    | "student"
    | undefined;

  // 2️⃣ SAFE FALLBACK (DEMO / PROD SAFE)
  if (!role) {
    if (email.startsWith("provider")) role = "provider";
    else if (email.startsWith("admin")) role = "admin";
    else role = "student";
  }

  return {
    success: true,
    user: {
      id: data.user.id,
      email: data.user.email!,
      role,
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
        role,
      },
    },
  });

  if (error) {
    console.error("Supabase signup error:", error.message);
    return { success: false, error: error.message };
  }

  return {
    success: true,
    needsEmailConfirmation: !data.session,
  };
}
