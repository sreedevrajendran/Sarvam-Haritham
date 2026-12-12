import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Users, Activity, Sparkles, CheckCircle2, AlertTriangle, Radio } from 'lucide-react';
import { MOCK_ADMIN_METRICS, type AdminMetrics } from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function OverviewPage() {
  const [liveUsers, setLiveUsers] = useState<number>(0);
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  // Subscribe to Realtime Presence `public-live-users`
  useEffect(() => {
    const channel = supabase.channel('public-live-users');
    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        setLiveUsers(Object.keys(state).length);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    async function loadMetrics() {
      setLoading(true);
      if (!isSupabaseConfigured) {
        setMetrics(MOCK_ADMIN_METRICS);
        setLiveUsers(14);
        setLoading(false);
        return;
      }
      const { data } = await supabase.rpc('get_admin_metrics');
      if (data) setMetrics(data as AdminMetrics);
      setLoading(false);
    }
    loadMetrics();
  }, []);

  const kpis = [
    {
      label: 'Total Requests Today',
      value: metrics?.requests_today ?? 0,
      icon: Activity,
      accent: 'text-[#0F766E]',
    },
    {
      label: 'Daily Active Users (DAU)',
      value: metrics?.dau_today ?? 0,
      icon: Users,
      accent: 'text-[#0F766E]',
    },
    {
      label: '30-Day Daily User Avg',
      value: metrics?.avg_dau_30d ?? 0,
      icon: Users,
      accent: 'text-slate-700',
    },
    {
      label: 'Active vs Cleaned Reports',
      value: `${metrics?.total_active_reports ?? 0} / ${metrics?.total_cleaned_reports ?? 0}`,
      icon: CheckCircle2,
      accent: 'text-[#15803D]',
    },
    {
      label: 'AI API Calls Today',
      value: metrics?.ai_api_calls_today ?? 0,
      icon: Sparkles,
      accent: 'text-amber-700',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Live Presence */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">Live Monitoring Overview</h1>
          <p className="text-xs text-slate-500">
            Real-time telemetry, IST usage metrics & civic waste resolution status
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 self-start">
          <Radio className="w-4 h-4 text-[#15803D] animate-pulse" />
          <span className="text-xs font-semibold text-[#15803D]">
            Live Users Right Now: <strong className="text-sm">{liveUsers}</strong>
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{kpi.label}</span>
                <Icon className={`w-4 h-4 ${kpi.accent}`} />
              </div>
              <div className="mt-2 text-2xl font-bold text-[#0F172A]">
                {loading ? '...' : kpi.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h2 className="text-sm font-bold text-[#0F172A] mb-3">
            Daily Traffic & Request Volume (Last 30 Days)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics?.daily_trend_30d || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(v) => String(v).slice(5)} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="#0F766E"
                  fill="#CCFBF1"
                  name="Requests"
                />
                <Area
                  type="monotone"
                  dataKey="dau"
                  stroke="#15803D"
                  fill="#DCFCE7"
                  name="DAU"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h2 className="text-sm font-bold text-[#0F172A] mb-3">
            Hourly Peak Usage (IST — Last 7 Days)
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics?.hourly_peak_ist || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={2} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="requests" fill="#0F766E" radius={[4, 4, 0, 0]} name="Requests" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {!loading && !metrics && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          <span>No telemetry data returned. Ensure migrations and seed data are applied.</span>
        </div>
      )}
    </div>
  );
}
