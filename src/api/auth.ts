import supabase from "../supabaseClient";

export interface LoginResponse {
  success: boolean;
  user?: {
    id: string;
    email: string;
    role: "admin" | "provider" | "student";
  };
}

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error("Login error:", error.message);
    return { success: false };
  }

  const role = data.user?.user_metadata?.role ?? null;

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
