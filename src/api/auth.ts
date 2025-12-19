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
   LOGIN (DEMO-STABLE)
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

  // 🔐 SINGLE SOURCE OF TRUTH FOR ROLE (FOR NOW)
  let role: "admin" | "provider" | "student";

  if (email.startsWith("admin")) role = "admin";
  else if (email.startsWith("provider")) role = "provider";
  else role = "student";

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
  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    console.error("Register error:", error.message);
    return { success: false };
  }

  return { success: true };
}
