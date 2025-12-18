import { useMemo, useState } from "react";
import {
  getLoggedInEmail,
  getProviderProfileByEmail,
  getListingsForProviderEmail,
  PLAN_RULES,
} from "./mock/providerData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#004AAD", "#F9943B"];

export default function ProviderAnalyticsDashboard() {
  const email = getLoggedInEmail();
  const provider = getProviderProfileByEmail(email);
  const listings = getListingsForProviderEmail(email);

  const [selectedId, setSelectedId] = useState(
    listings[0]?.id ?? ""
  );

  const selectedListing = useMemo(
    () => listings.find((l) => l.id === selectedId),
    [listings, selectedId]
  );

  if (!provider || !selectedListing) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-gray-600">
          No analytics available.
        </p>
      </div>
    );
  }

  const rules = PLAN_RULES[provider.planType];

  const barData = [
    { name: "Views", value: selectedListing.views },
    { name: "Clicks", value: selectedListing.clicks },
  ];

  const pieData = [
    { name: "Useful", value: selectedListing.usefulCount },
    { name: "Not Useful", value: selectedListing.notUsefulCount },
  ];

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="bg-[#F1EFE7] rounded-2xl p-6 shadow">
        <h1 className="text-2xl font-bold text-[#002060]">
          Analytics
        </h1>
        <p className="text-gray-600 mt-1">
          Listing-wise performance insights
        </p>

        {listings.length > 1 && (
          <select
            className="mt-4 border rounded-xl px-4 py-2"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {listings.map((l) => (
              <option key={l.id} value={l.id}>
                {l.listingTitle}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* BAR CHART */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-semibold text-[#002060] mb-4">
          Views & Clicks
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#004AAD" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* RATINGS */}
      {rules.analytics.ratings && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-semibold text-[#002060]">
              Ratings
            </h3>
            <p className="text-4xl font-bold text-[#004AAD] mt-4">
              {selectedListing.ratingAverage.toFixed(1)} ★
            </p>
            <p className="text-gray-500 text-sm">
              {selectedListing.ratingCount} ratings
            </p>
          </div>

          {rules.analytics.usefulVotes && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-semibold text-[#002060] mb-4">
                Feedback
              </h3>

              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    innerRadius={60}
                    outerRadius={90}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* REVIEWS */}
      {rules.analytics.reviews && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-semibold text-[#002060] mb-4">
            Student Reviews
          </h3>

          {selectedListing.comments.length ? (
            <div className="space-y-3">
              {selectedListing.comments.map((c, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-[#F1EFE7]"
                >
                  {c}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              No reviews yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
