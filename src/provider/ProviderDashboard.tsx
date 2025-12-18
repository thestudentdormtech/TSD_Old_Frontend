import { BarChart3, Building2, TrendingUp } from "lucide-react";
import {
  getLoggedInEmail,
  getProviderProfileByEmail,
  getListingsForProviderEmail,
} from "./mock/providerData";
import { useNavigate } from "react-router-dom";

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex items-center gap-4">
      <div className="p-3 rounded-xl bg-[#F1EFE7] text-[#004AAD]">
        {icon}
      </div>
      <div>
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-2xl font-bold text-[#002060]">
          {value}
        </div>
      </div>
    </div>
  );
}

export default function ProviderDashboard() {
  const navigate = useNavigate();
  const email = getLoggedInEmail();
  const provider = getProviderProfileByEmail(email);
  const listings = getListingsForProviderEmail(email);

  const totalViews = listings.reduce((s, l) => s + l.views, 0);
  const totalClicks = listings.reduce((s, l) => s + l.clicks, 0);

  if (!provider) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Provider Dashboard</h1>
        <p className="text-gray-600">
          No provider profile found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-[#004AAD] to-[#002060] rounded-2xl p-8 text-white shadow">
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {provider.providerName} 👋
        </h1>
        <p className="opacity-90">
          Plan: <span className="font-semibold">{provider.planType}</span>
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          label="Total Listings"
          value={listings.length}
          icon={<Building2 className="w-6 h-6" />}
        />
        <StatCard
          label="Total Views"
          value={totalViews}
          icon={<TrendingUp className="w-6 h-6" />}
        />
        <StatCard
          label="Total Clicks"
          value={totalClicks}
          icon={<BarChart3 className="w-6 h-6" />}
        />
      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          onClick={() => navigate("/provider/analytics")}
          className="bg-white rounded-2xl shadow p-6 cursor-pointer hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold text-[#002060]">
            View Analytics
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            Performance breakdown per listing
          </p>
        </div>

        <div
          onClick={() => navigate("/provider/listings")}
          className="bg-white rounded-2xl shadow p-6 cursor-pointer hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold text-[#002060]">
            Manage Listings
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            View and manage your properties
          </p>
        </div>
      </div>
    </div>
  );
}

