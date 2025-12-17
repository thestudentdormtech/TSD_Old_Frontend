/* —————————
useAuth.ts
———————— */

import { useEffect, useState } from "react";
import { getMe } from "../api/auth";

export function useAuth(requiredRole?: string) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        getMe().then(res => {
            if (!res.authenticated) {
                window.location.href = "/login";
            } else if (requiredRole && res.user.role !== requiredRole) {
                window.location.href = "/";
            } else {
                setUser(res.user);
                setLoading(false);
            }
        });
    }, []);

    return { user, loading };
}