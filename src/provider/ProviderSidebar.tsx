import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    BarChart3,
    Building2,
    LogOut,
} from "lucide-react";
import supabase from "../supabaseClient";

export default function ProviderSidebar() {
    const navigate = useNavigate();

    async function handleLogout() {
        await supabase.auth.signOut();
        localStorage.removeItem("tsd_user");
        navigate("/login");
    }

    const linkClass =
        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition";
    const activeClass = "bg-blue-100 text-blue-700";
    const inactiveClass = "text-gray-600 hover:bg-gray-100";

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r flex flex-col">
            {/* LOGO */}
            <div className="p-6 text-xl font-bold border-b">
                Provider Panel
            </div>

            {/* NAV */}
            <nav className="flex-1 p-4 space-y-2">
                <NavLink
                    to="/provider/dashboard"
                    className={({ isActive }) =>
                        `${linkClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                </NavLink>

                <NavLink
                    to="/provider/analytics"
                    className={({ isActive }) =>
                        `${linkClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <BarChart3 className="w-5 h-5" />
                    Analytics
                </NavLink>

                <NavLink
                    to="/provider/listings"
                    className={({ isActive }) =>
                        `${linkClass} ${isActive ? activeClass : inactiveClass}`
                    }
                >
                    <Building2 className="w-5 h-5" />
                    My Listings
                </NavLink>
            </nav>

            {/* LOGOUT */}
            <div className="p-4 border-t">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50"
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </button>
            </div>
        </aside>
    );
}
