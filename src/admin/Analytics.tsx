import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Eye, Clock, Activity, Download, Zap, Target, RefreshCw, MousePointerClick, ArrowUpRight, ArrowDownRight, Calendar, Sparkles } from 'lucide-react';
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

  // Date range picker state
  const [fromDate, setFromDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString().split('T')[0];
  });
  const [toDate, setToDate] = useState(() => new Date().toISOString().split('T')[0]);

  // NEW: Peak hours and avg time per page
  const [peakHours, setPeakHours] = useState<any[]>([]);
  const [avgTimePerPage, setAvgTimePerPage] = useState<any[]>([]);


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
        `${SUPABASE_URL}/functions/v1/admin-analytics?fromDate=${fromDate}&toDate=${toDate}`,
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
      setPeakHours(data.peakHours ?? []);
      setAvgTimePerPage(data.avgTimePerPage ?? []);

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

  // Calculate engagement metrics
  const avgTimeAcrossPages = avgTimePerPage.length > 0
    ? Math.round(avgTimePerPage.reduce((sum, p) => sum + Number(p.avg_time || 0), 0) / avgTimePerPage.length)
    : 0;

  // Engagement Score: based on avg time (30sec = 50 score, 2min = 100 score)
  const engagementScore = avgTimeAcrossPages > 0
    ? Math.min(100, Math.round((avgTimeAcrossPages / 120) * 100))
    : 0;

  // Peak hour of the day
  const peakHour = peakHours.length > 0
    ? peakHours.reduce((max, h) => h.count > max.count ? h : max, peakHours[0])
    : null;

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
            {/* Date Range Picker */}
            <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-3 py-2">
              <span className="text-sm text-gray-600">From</span>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              />
              <span className="text-sm text-gray-600">To</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-sm"
              />
              <button
                onClick={loadAllAnalytics}
                className="px-4 py-1 bg-orange-400 text-blue-900 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Apply
              </button>
            </div>
            <button
              onClick={loadAllAnalytics}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={() => {
                // CSV Export
                const lines: string[] = [];
                lines.push('THE STUDENT DORM - ANALYTICS REPORT');
                lines.push(`Report Period,${fromDate} to ${toDate}`);
                lines.push(`Generated On,${new Date().toLocaleString()}`);
                lines.push('');
                lines.push('EXECUTIVE SUMMARY');
                lines.push('Metric,Value');
                lines.push(`Total Page Views,${totalViews}`);
                lines.push(`Unique Users,${summary.unique_users || 0}`);
                lines.push(`Avg Daily Users,${Math.round(summary.avg_dau || 0)}`);
                lines.push(`Mobile Share,${(summary.mobile_share || 0).toFixed(1)}%`);
                lines.push(`Live Users,${liveUsers}`);
                lines.push(`Engagement Score,${engagementScore}/100`);
                lines.push('');
                lines.push('DAILY TRAFFIC');
                lines.push('Date,Page Views');
                dailyEvents.forEach(d => lines.push(`${d.day},${d.total}`));
                lines.push('');
                lines.push('TOP PAGES');
                lines.push('Page URL,Views');
                topPages.forEach(p => lines.push(`"${p.url}",${p.count}`));
                lines.push('');
                lines.push('DEVICE BREAKDOWN');
                lines.push('Device,Count');
                deviceData.forEach(d => lines.push(`${d.device},${d.total}`));
                lines.push('');
                if (peakHours.length > 0) {
                  lines.push('PEAK HOURS');
                  lines.push('Hour,Views');
                  peakHours.forEach(h => lines.push(`${h.hour}:00,${h.count}`));
                  lines.push('');
                }
                if (avgTimePerPage.length > 0) {
                  lines.push('AVG TIME PER PAGE');
                  lines.push('Page URL,Avg Time (sec)');
                  avgTimePerPage.forEach(p => lines.push(`"${p.page_url}",${p.avg_time}`));
                  lines.push('');
                }
                if (revisits.length > 0) {
                  lines.push('USER REVISITS');
                  lines.push('Visitor ID,Visits,Last Seen');
                  revisits.slice(0, 50).forEach(r => lines.push(`${r.visitor_id},${r.visits},${new Date(r.last_seen).toLocaleString()}`));
                }
                const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `tsd-analytics-${fromDate}-to-${toDate}.csv`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="px-6 py-2 bg-orange-400 text-blue-900 rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV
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

      <div className="grid grid-cols-6 gap-4 mb-8">
        <KPICard title="New Users" value={newUsers.toLocaleString()} icon={Users} />
        <KPICard title="Returning Users" value={returningUsers.toLocaleString()} icon={RefreshCw} />
        <KPICard title="Today's Visitors" value={todayVisitors.toLocaleString()} icon={Activity} />
        <KPICard title="Today's Pageviews" value={todayPageviews.toLocaleString()} icon={Eye} />
        <KPICard
          title="Engagement Score"
          value={engagementScore > 0 ? `${engagementScore}/100` : '—'}
          icon={Target}
          subtitle={avgTimeAcrossPages > 0 ? `${avgTimeAcrossPages}s avg time` : 'Collecting data'}
        />
        <KPICard
          title="Peak Hour"
          value={peakHour ? `${peakHour.hour}:00` : '—'}
          icon={Clock}
          subtitle={peakHour ? `${peakHour.count} views` : 'No data yet'}
        />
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
                  {['7d', '30d', '90d'].map(t => (
                    <button
                      key={t}
                      onClick={() => setTimeframe(t)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${timeframe === t
                        ? 'bg-blue-50 text-blue-900'
                        : 'text-gray-500 hover:bg-gray-50'
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dailyEvents}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      dy={10}
                      tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#64748b', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="total"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorViews)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Device Distribution - Real Data */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Device Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={deviceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="total"
                    >
                      {deviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#3b82f6', '#f59e0b', '#10b981', '#6366f1'][index % 4]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Top Pages - Real Data */}
            <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Top Pages</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b border-gray-100">
                      <th className="pb-3 text-sm font-semibold text-gray-600">Page URL</th>
                      <th className="pb-3 text-sm font-semibold text-gray-600">Views</th>
                      <th className="pb-3 text-sm font-semibold text-gray-600">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPages.map((page, i) => (
                      <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                        <td className="py-3 text-sm font-medium text-gray-900">{page.url}</td>
                        <td className="py-3 text-sm text-gray-600">{page.count.toLocaleString()}</td>
                        <td className="py-3">
                          <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500 rounded-full"
                              style={{ width: `${(page.count / Math.max(...topPages.map(p => p.count))) * 100}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Insights - Placeholder */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                  <h3 className="text-xl font-bold">AI Insights</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <p className="text-sm font-medium mb-1 text-indigo-100">Growth Opportunity</p>
                    <p className="text-sm">Traffic spikes on weekends. Consider launching weekend-specific campaigns.</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <p className="text-sm font-medium mb-1 text-indigo-100">User Behavior</p>
                    <p className="text-sm">Mobile users have 15% higher bounce rate. optimize mobile layout.</p>
                  </div>
                  <button className="w-full py-2 bg-white text-indigo-600 rounded-lg font-semibold text-sm hover:bg-indigo-50 transition-colors">
                    Generate Full Report
                  </button>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/30 rounded-full -ml-12 -mb-12 blur-xl"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Average Time Per Page Chart (Engagement) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Average Time per Page</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={avgTimePerPage}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" unit="s" />
                    <YAxis dataKey="page_url" type="category" width={100} tick={{ fontSize: 10 }} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="avg_time" name="Avg Time (s)" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Peak Hours Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Peak Hours (Activity)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={peakHours}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="hour" tickFormatter={(h) => `${h}:00`} />
                    <YAxis />
                    <Tooltip cursor={{ fill: '#f3f4f6' }} labelFormatter={(h) => `${h}:00`} />
                    <Bar dataKey="count" name="Views" fill="#ec4899" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Device Trend - Real */}
            <div className="col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Device Usage Trend</h3>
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