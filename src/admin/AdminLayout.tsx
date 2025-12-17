import { NavLink, Outlet } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  PieChart,
  BarChart,
  LogOut,
  DollarSign,
  Layers,
  Briefcase,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminLayout() {
  const [financeOpen, setFinanceOpen] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [role, setRole] = useState<string | null>(null);

  const sidebarWidth = collapsed ? "w-20" : "w-64";

  useEffect(() => {
    const rawUser = localStorage.getItem("tsd_user");
    if (!rawUser) return;

    try {
      const user = JSON.parse(rawUser);
      setRole(user.role || null);
    } catch {
      setRole(null);
    }
  }, []);

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#071739] text-white">
        Loading admin panel...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-screen">

      {/* SIDEBAR */}
      <aside
        className={`
          ${sidebarWidth}
          h-screen fixed left-0 top-0 
          flex flex-col 
          p-5 
          text-white 
          shadow-xl 
          bg-[#071739]
          border-r border-white/10
          transition-all duration-300
          overflow-hidden
        `}
      >
        {/* TOP SECTION */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <img
              src="/images/tsd-logo.png"
              className={`transition-all duration-300 ${
                collapsed ? "w-8 h-8" : "w-10 h-10"
              }`}
              alt="TSD Logo"
            />
            {!collapsed && (
              <h1 className="text-xl font-bold tracking-wide text-white">
                TSD Admin
              </h1>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-md hover:bg-white/10 transition text-white"
          >
            {collapsed ? <Menu size={20} /> : <X size={20} />}
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2 text-sm">

          <TSDNavLink collapsed={collapsed} to="/admin/dashboard" icon={<LayoutDashboard size={18} />}>
            Dashboard
          </TSDNavLink>

          {(role === "admin" || role === "superadmin") && (
            <>
              <TSDNavLink collapsed={collapsed} to="/admin/analytics" icon={<PieChart size={18} />}>
                Analytics
              </TSDNavLink>

              <TSDNavLink collapsed={collapsed} to="/admin/logs" icon={<BarChart size={18} />}>
                Logs
              </TSDNavLink>

              <div className={collapsed ? "pointer-events-none opacity-30" : "opacity-100"}>
                <button
                  onClick={() => setFinanceOpen((v) => !v)}
                  className={`
                    w-full flex items-center justify-between px-4 py-2 mt-4 mb-1
                    rounded-lg 
                    bg-white/5 hover:bg-white/10
                    text-white font-medium
                    transition
                    ${collapsed ? "hidden" : "flex"}
                  `}
                >
                  <span className="flex items-center gap-3">
                    <DollarSign size={18} />
                    Finance
                  </span>
                  {financeOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>

                {!collapsed && financeOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-white/10 pl-3">
                    <TSDNavLinkSmall to="/admin/finance" label="Master Setup" />
                    <TSDNavLinkSmall to="/admin/finance/invoices" label="Invoices & Payments" />
                    <TSDNavLinkSmall to="/admin/finance/analytics" label="Finance Analytics" />
                  </div>
                )}
              </div>
            </>
          )}

          {(role === "provider" || role === "superadmin") && (
            <TSDNavLink collapsed={collapsed} to="/admin/provider" icon={<Layers size={18} />}>
              Listing Management
            </TSDNavLink>
          )}

          {(role === "partner" || role === "superadmin") && (
            <TSDNavLink collapsed={collapsed} to="/admin/partners" icon={<Briefcase size={18} />}>
              Partner Management
            </TSDNavLink>
          )}

          {(role === "sales" || role === "superadmin") && (
            <TSDNavLink collapsed={collapsed} to="/admin/sales" icon={<Briefcase size={18} />}>
              Sales Management
            </TSDNavLink>
          )}

        </nav>

        {/* LOGOUT */}
        <div className="mt-auto pt-10">
          <button
            className={`
              w-full flex items-center justify-center gap-2 
              bg-[#F9943B] hover:bg-orange-600 
              transition text-white 
              p-2 rounded-lg shadow-md
              ${collapsed ? "px-1" : ""}
            `}
          >
            <LogOut size={16} />
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className={`transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"} flex-1 min-h-screen p-8`}>
        <Outlet />
      </main>
    </div>
  );
}

/* MAIN NAV LINK */
function TSDNavLink({ to, icon, children, collapsed }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        flex items-center gap-3 
        px-4 py-2 rounded-lg transition 
        ${isActive 
          ? "bg-[#F9943B] text-white font-semibold shadow-md" 
          : "hover:bg-white/10 text-white/90"} 
        ${collapsed ? "justify-center px-0" : ""}
        `
      }
    >
      {icon}
      {!collapsed && children}
    </NavLink>
  );
}

/* SUB NAV LINK */
function TSDNavLinkSmall({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        px-3 py-1.5 rounded-md text-sm transition
        ${isActive 
          ? "bg-[#F9943B] text-white font-semibold shadow-md" 
          : "text-white/80 hover:bg-white/20 hover:text-white"} 
        `
      }
    >
      {label}
    </NavLink>
  );
}
