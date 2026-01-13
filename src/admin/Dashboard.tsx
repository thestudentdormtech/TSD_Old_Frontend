import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import supabase from "../supabaseClient";

interface DailyPoint {
  date: string;
  count: number;
}

interface NewReturning {
  type: "new" | "returning";
  count: number;
}

interface TopPage {
  url: string;
  count: number;
}

export default function Dashboard() {
  const [trend, setTrend] = useState<DailyPoint[]>([]);
  const [newReturning, setNewReturning] = useState<NewReturning[]>([]);
  const [topPages, setTopPages] = useState<TopPage[]>([]);
  const [liveUsers, setLiveUsers] = useState(0);

  const [todayVisitors, setTodayVisitors] = useState(0);
  const [todayPageviews, setTodayPageviews] = useState(0);
  const [total30d, setTotal30d] = useState(0);
  const [mobileShare, setMobileShare] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* ============================
     LIVE USERS
  ============================ */
  useEffect(() => {
    const wsUrl =
      window.location.hostname === "localhost"
        ? "ws://localhost:5001"
        : "wss://tsd-backend-wxzv.onrender.com";

    const ws = new WebSocket(wsUrl);
    ws.onmessage = (e) => {
      const n = parseInt(e.data, 10);
      if (!isNaN(n)) setLiveUsers(n);
    };

    return () => ws.close();
  }, []);

  /* ============================
     LOAD ANALYTICS (SUPABASE)
  ============================ */
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        // Calculate default date range (last 30 days)
        const toDate = new Date().toISOString();
        const fromDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

        const [
          summaryRes,
          dailyRes,
          nrRes,
          pagesRes,
        ] = await Promise.all([
          supabase.rpc("analytics_summary", { from_date: fromDate, to_date: toDate }),
          supabase.rpc("daily_events", { from_date: fromDate, to_date: toDate }),
          supabase.rpc("new_vs_returning", { from_date: fromDate, to_date: toDate }),
          supabase.rpc("get_top_pages", { from_date: fromDate, to_date: toDate }),
        ]);

        if (summaryRes.error) throw summaryRes.error;
        if (dailyRes.error) throw dailyRes.error;

        const summary = summaryRes.data?.[0] ?? {};

        setTodayVisitors(summary.today_visitors ?? 0);
        setTodayPageviews(summary.today_pageviews ?? 0);
        setMobileShare(summary.mobile_share ?? 0);

        setTrend(
          (dailyRes.data ?? []).map((d: any) => ({
            date: d.day,
            count: d.total,
          }))
        );

        setTotal30d(
          (dailyRes.data ?? []).reduce(
            (s: number, d: any) => s + (d.total ?? 0),
            0
          )
        );

        setNewReturning(nrRes.data ?? []);
        setTopPages(pagesRes.data ?? []);

        setError(null);
      } catch (err: any) {
        console.error(err);
        setError("Analytics backend unavailable");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const cards = [
    { label: "Live Users", value: liveUsers },
    { label: "Today's Visitors", value: todayVisitors },
    { label: "Today's Pageviews", value: todayPageviews },
    { label: "Total Events (30 days)", value: total30d },
    {
      label: "Mobile Share",
      value: `${mobileShare.toFixed(1)}%`,
      subtitle: "vs Desktop",
    },
  ];

  return (
    <div className="min-h-screen bg-[#02173A] text-white p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard Overview</h1>
        {loading && (
          <span className="text-xs text-gray-300">Refreshing…</span>
        )}
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="bg-[#071E4F] border border-white/5 rounded-2xl p-4 shadow-md"
          >
            <div className="text-xs text-gray-300 uppercase">
              {c.label}
            </div>
            <div className="mt-3 text-2xl font-bold">{c.value}</div>
            {c.subtitle && (
              <div className="mt-1 text-[11px] text-gray-400">
                {c.subtitle}
              </div>
            )}
          </div>
        ))}
      </div>

      {error && (
        <div className="bg-red-900/40 border border-red-500/40 text-red-100 text-sm px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      {/* TREND */}
      <div className="bg-[#071E4F] rounded-2xl p-5">
        <h2 className="text-sm font-semibold mb-4">
          Event Trend (last 30 days)
        </h2>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={trend}>
              <CartesianGrid stroke="#ffffff10" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#38bdf8"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* NEW VS RETURNING + TOP PAGES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#071E4F] rounded-2xl p-5">
          <h2 className="text-sm font-semibold mb-4">
            New vs Returning Users
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={newReturning}
                dataKey="count"
                nameKey="type"
                innerRadius={60}
                outerRadius={90}
              >
                <Cell fill="#38bdf8" />
                <Cell fill="#f59e0b" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#071E4F] rounded-2xl p-5">
          <h2 className="text-sm font-semibold mb-4">
            Top Pages
          </h2>
          <table className="w-full text-xs">
            <tbody>
              {topPages.map((p, i) => (
                <tr key={i} className="border-t border-white/10">
                  <td className="py-2 truncate">{p.url}</td>
                  <td className="py-2 text-right">{p.count}</td>
                </tr>
              ))}
              {topPages.length === 0 && (
                <tr>
                  <td colSpan={2} className="py-3 text-gray-400">
                    No data yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
