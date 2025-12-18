import supabase from "../supabaseClient";

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { success: false };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("id", data.user.id)
    .single();

  if (!profile) {
    return { success: false };
  }

  return {
    success: true,
    user: {
      id: data.user.id,
      email: data.user.email,
      role: profile.role,
    },
  };
}

export async function logout() {
  await supabase.auth.signOut();
}

export async function getMe() {
  const { data } = await supabase.auth.getSession();
  if (!data.session) return null;

  const user = data.session.user;

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile) return null;

  return {
    id: user.id,
    email: user.email,
    role: profile.role,
  };
}
