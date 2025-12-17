import React, { createContext, useContext, useEffect, useState } from "react";
import supabase from "../supabaseClient";

type Role = "admin" | "provider" | "student";

interface AuthContextType {
    user: any | null;
    role: Role | null;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    role: null,
    loading: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any | null>(null);
    const [role, setRole] = useState<Role | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        init();

        const { data: listener } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                await handleSession(session);
            }
        );

        return () => {
            listener.subscription.unsubscribe();
        };
    }, []);

    async function init() {
        const { data } = await supabase.auth.getSession();
        await handleSession(data.session);
    }

    async function handleSession(session: any) {
        setLoading(true);

        const sessionUser = session?.user ?? null;
        setUser(sessionUser);

        if (!sessionUser) {
            setRole(null);
            setLoading(false);
            return;
        }

        // 🔥 GUARANTEE PROFILE EXISTS
        let { data: profile, error } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", sessionUser.id)
            .single();

        // ❗ If profile does NOT exist → create it
        if (error || !profile) {
            const { data: newProfile, error: insertError } = await supabase
                .from("profiles")
                .insert({
                    id: sessionUser.id,
                    role: "provider", // 👈 DEFAULT ROLE
                })
                .select("role")
                .single();

            if (insertError) {
                console.error("❌ Failed to create profile", insertError);
                setRole(null);
                setLoading(false);
                return;
            }

            setRole(newProfile.role);
            setLoading(false);
            return;
        }

        setRole(profile.role);
        setLoading(false);
    }

    return (
        <AuthContext.Provider value={{ user, role, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
