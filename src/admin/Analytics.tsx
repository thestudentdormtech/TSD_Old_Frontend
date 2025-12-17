import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Eye, Clock, Activity, Download, Zap, Target, RefreshCw, MousePointerClick, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import supabase from '../supabaseClient'


const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;




const Analytics = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeframe, setTimeframe] = useState('30d');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const [summary, setSummary] = useState<any>({});
  const [dailyEvents, setDailyEvents] = useState<any[]>([]);
  const [topPages, setTopPages] = useState<any[]>([]);
  const [deviceData, setDeviceData] = useState<any[]>([]);
  const [newReturning, setNewReturning] = useState<any[]>([]);
  const [revisits, setRevisits] = useState<any[]>([]);
  const [deviceTrend, setDeviceTrend] = useState<any[]>([]);
  const [activeUsers, setActiveUsers] = useState(0);
  const [liveUsers, setLiveUsers] = useState(0);


  useEffect(() => {
    const fetchLiveUsers = async () => {
      const res = await supabase.rpc('active_users');
      setLiveUsers(res.data?.[0]?.count || 0);
    };

    fetchLiveUsers(); // ✅ initial fetch

    const interval = setInterval(fetchLiveUsers, 30_000);
    return () => clearInterval(interval);
  }, []);



  // WebSocket for live users


  // Load all analytics data from Supabase
  useEffect(() => {
    loadAllAnalytics();

  }, []);

  async function loadAllAnalytics() {
    try {
      setLoading(true);

      const res = await fetch(
        `${SUPABASE_URL}/functions/v1/admin-analytics`,
        {
          method: 'GET',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();

      console.log('ADMIN ANALYTICS PAYLOAD →', data);

      setSummary(data.summary ?? {});
      setDailyEvents(data.dailyEvents ?? []);
      setTopPages(data.topPages ?? []);
      setDeviceData(data.deviceData ?? []);
      setDeviceTrend(data.deviceTrend ?? []);
      setNewReturning(data.newReturning ?? []);
      setRevisits(data.revisits ?? []);
      setLiveUsers(data.liveUsers ?? 0);

      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  }


  // Calculate metrics from real data
  const totalViews = dailyEvents.reduce((sum, d) => sum + (d.total || 0), 0);
  const uniqueUsers = summary.unique_users || 0;
  const avgDau = summary.avg_dau || 0;
  const mobileShare = summary.mobile_share || 0;
  const todayVisitors = summary.today_visitors || 0;
  const todayPageviews = summary.today_pageviews || 0;
  const newUsers = newReturning.find(n => n.type === 'new')?.count || 0;
  const returningUsers = newReturning.find(n => n.type === 'returning')?.count || 0;


  const bounceRate = 42.3;
  const avgSessionTime = '4:32';

  const KPICard = ({ title, value, change, icon: Icon, subtitle }: any) => (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
          <Icon className="w-5 h-5 text-blue-900" />
        </div>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-semibold ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-500">{title}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Advanced Analytics</h1>
            <p className="text-gray-600">Complete insights for The Student Dorm platform</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={loadAllAnalytics}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button className="px-6 py-2 bg-orange-400 text-blue-900 rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="flex gap-2 border-b border-gray-200">
          {['overview', 'traffic', 'pages', 'devices', 'users'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium capitalize transition-colors ${activeTab === tab
                ? 'border-b-2 border-orange-400 text-blue-900'
                : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards - All Real Data */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        <KPICard title="Total Views" value={totalViews.toLocaleString()} icon={Eye} subtitle="All pages combined" />
        <KPICard title="Unique Users" value={uniqueUsers.toLocaleString()} icon={Users} subtitle="Logged-in users" />
        <KPICard title="Avg Daily Users" value={Math.round(avgDau).toLocaleString()} icon={Activity} subtitle="Daily active" />
        <KPICard title="Mobile Share" value={`${mobileShare.toFixed(1)}%`} icon={MousePointerClick} subtitle="vs Desktop" />
        <KPICard title="Live Users" value={liveUsers} icon={Zap} subtitle="Active in last 5 min" />
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <KPICard title="New Users" value={newUsers.toLocaleString()} icon={Users} />
        <KPICard title="Returning Users" value={returningUsers.toLocaleString()} icon={RefreshCw} />
        <KPICard title="Today's Visitors" value={todayVisitors.toLocaleString()} icon={Activity} />
        <KPICard title="Today's Pageviews" value={todayPageviews.toLocaleString()} icon={Eye} />
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Traffic Overview Chart - Real Data */}
            <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Traffic Overview</h3>
                  <p className="text-sm text-gray-500">Daily event trends from your site</p>
                </div>
                <div className="flex gap-2">
                  {['7d', '30d', '90d'].map(tf => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${timeframe === tf ? 'bg-blue-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={dailyEvents}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
                  <Area type="monotone" dataKey="total" stroke="#1e3a8a" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Device Distribution - Real Data */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Device Distribution</h3>
              <p className="text-sm text-gray-500 mb-6">Real user devices</p>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="total"
                    nameKey="device"
                  >
                    <Cell fill="#002060" />
                    <Cell fill="#F99F53" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {deviceData.map((device, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: idx === 0 ? '#002060' : '#F99F53' }}></div>
                      <span className="text-gray-700 capitalize">{device.device}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{device.total.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Top Pages - Real Data */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Top Performing Pages</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-2 text-xs font-semibold text-gray-600 uppercase">Page</th>
                      <th className="text-right py-3 px-2 text-xs font-semibold text-gray-600 uppercase">Views</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPages.slice(0, 8).map((page, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-2 text-sm text-gray-900">{page.url}</td>
                        <td className="py-3 px-2 text-sm text-right font-semibold text-gray-900">{page.count?.toLocaleString()}</td>
                      </tr>
                    ))}
                    {topPages.length === 0 && (
                      <tr>
                        <td colSpan={2} className="py-4 text-center text-gray-500">No page data yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* New vs Returning - Real Data */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">New vs Returning Users</h3>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={newReturning}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                    nameKey="type"
                  >
                    <Cell fill="#004AAD" />
                    <Cell fill="#F99F53" />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-4">
                {newReturning.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: idx === 0 ? '#004AAD' : '#F99F53' }}></div>
                      <span className="text-gray-700 capitalize">{item.type}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{item.count.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Device Trend - Real Data */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Mobile vs Desktop Trend</h3>
            <p className="text-sm text-gray-500 mb-4">Device usage over time</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={deviceTrend}>
                <defs>
                  <linearGradient id="colorDesktop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#004AAD" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#004AAD" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorMobile" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F99F53" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F99F53" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
                <Legend />
                <Area type="monotone" dataKey="desktop" stroke="#004AAD" fillOpacity={1} fill="url(#colorDesktop)" strokeWidth={2} />
                <Area type="monotone" dataKey="mobile" stroke="#F99F53" fillOpacity={1} fill="url(#colorMobile)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* Users Tab - Real Data */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">User Revisits</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Visitor ID</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Visits</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {revisits.map((r, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4 text-sm text-gray-900 font-mono">{r.visitor_id?.substring(0, 12)}...</td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-gray-900">{r.visits}</td>
                    <td className="py-3 px-4 text-sm text-right text-gray-600">{new Date(r.last_seen).toLocaleString()}</td>
                  </tr>
                ))}
                {revisits.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-4 text-center text-gray-500">No revisit data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Traffic Tab - Real Data */}
      {activeTab === 'traffic' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Detailed Traffic Analysis</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={dailyEvents}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
              <Legend />
              <Line type="monotone" dataKey="total" stroke="#1e3a8a" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Pages Tab - Real Data */}
      {activeTab === 'pages' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">All Pages Performance</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={topPages}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="url" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="count" fill="#004AAD" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Devices Tab - Real Data */}
      {activeTab === 'devices' && (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Device Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ device, total }) => `${device}: ${total}`}
                  outerRadius={100}
                  dataKey="total"
                  nameKey="device"
                >
                  <Cell fill="#002060" />
                  <Cell fill="#F99F53" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Device Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={deviceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="desktop" stroke="#002060" strokeWidth={2} />
                <Line type="monotone" dataKey="mobile" stroke="#F99F53" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;