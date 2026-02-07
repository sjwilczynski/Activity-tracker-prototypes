import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area,
} from 'recharts'
import {
  LayoutDashboard, BarChart3, Flame, Trophy, Clock, ChevronRight,
  Zap, Calendar, Waves, Footprints, Bike, Mountain, Dribbble,
  Activity, TrendingUp, Timer, Sun,
} from 'lucide-react'
import {
  activities, weeklyData, monthlyTrend, activityDistribution,
  categoryDistribution, streakData, hourlyActivity,
  activeVsInactive,
} from '../../data/mockData'

const activityIcons: Record<string, React.ReactNode> = {
  Jogging: <Footprints className="w-4 h-4" />,
  Swimming: <Waves className="w-4 h-4" />,
  Cycling: <Bike className="w-4 h-4" />,
  Football: <Dribbble className="w-4 h-4" />,
  Yoga: <Sun className="w-4 h-4" />,
  Hiking: <Mountain className="w-4 h-4" />,
}

const intensityColors = {
  low: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', dot: 'bg-emerald-400' },
  medium: { bg: 'bg-amber-500/20', text: 'text-amber-400', dot: 'bg-amber-400' },
  high: { bg: 'bg-rose-500/20', text: 'text-rose-400', dot: 'bg-rose-400' },
}

// Generate heatmap data for 4 weeks
const heatmapData = Array.from({ length: 28 }, (_, i) => {
  const vals = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3]
  return vals[Math.floor(Math.random() * vals.length)]
})

const heatmapColors = ['rgba(139,92,246,0)', 'rgba(139,92,246,0.25)', 'rgba(139,92,246,0.5)', 'rgba(139,92,246,0.85)']

function CustomTooltipBar({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#12121f]/90 px-4 py-3 shadow-2xl backdrop-blur-xl"
      style={{ fontFamily: 'Sora' }}>
      <p className="text-xs font-light text-white/50 mb-1">{label}</p>
      <p className="text-sm font-medium text-white">{payload[0].value} min</p>
    </div>
  )
}

function CustomTooltipArea({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#12121f]/90 px-4 py-3 shadow-2xl backdrop-blur-xl"
      style={{ fontFamily: 'Sora' }}>
      <p className="text-xs font-light text-white/50 mb-1">{label}</p>
      <p className="text-sm font-medium text-white">{payload[0].value} min</p>
    </div>
  )
}

function CustomTooltipPie({ active, payload }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#12121f]/90 px-4 py-3 shadow-2xl backdrop-blur-xl"
      style={{ fontFamily: 'Sora' }}>
      <p className="text-xs font-light text-white/50 mb-1">{payload[0].name}</p>
      <p className="text-sm font-medium text-white">{payload[0].value} sessions</p>
    </div>
  )
}

function CustomTooltipHourly({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-white/10 bg-[#12121f]/90 px-4 py-3 shadow-2xl backdrop-blur-xl"
      style={{ fontFamily: 'Sora' }}>
      <p className="text-xs font-light text-white/50 mb-1">{label}</p>
      <p className="text-sm font-medium text-white">{payload[0].value} activities</p>
    </div>
  )
}

export default function Design1() {
  const [tab, setTab] = useState<'dashboard' | 'analytics'>('dashboard')

  const navItems = [
    { id: 'dashboard' as const, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'analytics' as const, icon: BarChart3, label: 'Analytics' },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ fontFamily: 'Sora', background: '#08080f' }}>
      <style>{`
        @keyframes aurora1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          33% { transform: translate(60px, -40px) scale(1.15); opacity: 0.45; }
          66% { transform: translate(-30px, 30px) scale(0.9); opacity: 0.25; }
        }
        @keyframes aurora2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.25; }
          50% { transform: translate(-80px, 50px) scale(1.2); opacity: 0.4; }
        }
        @keyframes aurora3 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
          40% { transform: translate(40px, 60px) scale(1.1); opacity: 0.35; }
          80% { transform: translate(-50px, -30px) scale(0.95); opacity: 0.15; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.05); opacity: 0.8; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .glass-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        .glass-card:hover {
          background: rgba(255,255,255,0.05);
          border-color: rgba(255,255,255,0.1);
          box-shadow: inset 0 0 30px rgba(139,92,246,0.03), 0 8px 32px rgba(0,0,0,0.3);
        }
        .glow-btn {
          box-shadow: 0 0 20px rgba(139,92,246,0.3), 0 0 60px rgba(139,92,246,0.1);
        }
        .glow-btn:hover {
          box-shadow: 0 0 30px rgba(139,92,246,0.5), 0 0 80px rgba(139,92,246,0.2);
        }
        .nav-active {
          box-shadow: 0 0 12px rgba(139,92,246,0.6), inset 0 0 12px rgba(139,92,246,0.1);
        }
        .stat-accent-violet { border-top: 2px solid #8b5cf6; }
        .stat-accent-cyan { border-top: 2px solid #06b6d4; }
        .stat-accent-amber { border-top: 2px solid #f59e0b; }
        .stat-accent-rose { border-top: 2px solid #f43f5e; }
        .category-bar {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .shimmer {
          background: linear-gradient(110deg, transparent 33%, rgba(255,255,255,0.03) 50%, transparent 67%);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      {/* Aurora background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: 600, height: 600, top: '-10%', left: '15%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
            animation: 'aurora1 12s ease-in-out infinite',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 500, height: 500, top: '40%', right: '-5%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
            animation: 'aurora2 15s ease-in-out infinite',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 400, height: 400, bottom: '-5%', left: '40%',
            background: 'radial-gradient(circle, rgba(244,63,94,0.08) 0%, transparent 70%)',
            animation: 'aurora3 18s ease-in-out infinite',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 300, height: 300, top: '20%', left: '60%',
            background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)',
            animation: 'aurora1 20s ease-in-out infinite reverse',
            filter: 'blur(60px)',
          }}
        />
        {/* Subtle star field */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 0.5,
              height: Math.random() * 2 + 0.5,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.3 + 0.05,
              animation: `pulse-ring ${Math.random() * 4 + 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-[68px] flex flex-col items-center py-6 border-r border-white/[0.04] bg-white/[0.01] backdrop-blur-sm flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center mb-10"
            style={{ animation: 'float 4s ease-in-out infinite' }}>
            <Activity className="w-4 h-4 text-white" />
          </div>

          <nav className="flex flex-col items-center gap-2 flex-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  tab === item.id
                    ? 'bg-violet-500/20 text-violet-400 nav-active'
                    : 'text-white/30 hover:text-white/60 hover:bg-white/[0.04]'
                }`}
                title={item.label}
              >
                <item.icon className="w-[18px] h-[18px]" />
              </button>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400 flex items-center justify-center text-[10px] font-semibold text-white">
              SW
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-8 max-h-screen">
          {tab === 'dashboard' ? <DashboardTab /> : <AnalyticsTab />}
        </main>
      </div>
    </div>
  )
}

function DashboardTab() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      {/* Welcome header */}
      <div className="flex items-end justify-between mb-2">
        <div>
          <p className="text-white/30 text-xs font-light tracking-widest uppercase mb-2">February 7, 2026</p>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome back, <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">Stanislaw</span>
          </h1>
          <p className="text-white/40 text-sm font-light mt-1">Your activity streak is on fire. Keep going.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-white/30 font-light">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Live tracking
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 stat-accent-violet transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/40 text-xs font-light tracking-wide uppercase">Total Activities</span>
            <div className="w-7 h-7 rounded-lg bg-violet-500/10 flex items-center justify-center">
              <Trophy className="w-3.5 h-3.5 text-violet-400" />
            </div>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight">20</p>
          <div className="flex items-center gap-1.5 mt-2">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <span className="text-emerald-400 text-[11px] font-medium">+12%</span>
            <span className="text-white/25 text-[11px] font-light">vs last month</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 stat-accent-amber transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/40 text-xs font-light tracking-wide uppercase">Active Streak</span>
            <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
            </div>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight">{streakData.current}<span className="text-lg font-light text-white/40 ml-1">days</span></p>
          <div className="flex items-center gap-1.5 mt-2">
            <Zap className="w-3 h-3 text-amber-400" />
            <span className="text-white/40 text-[11px] font-light">Longest: {streakData.longest} days</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 stat-accent-cyan transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/40 text-xs font-light tracking-wide uppercase">This Week</span>
            <div className="w-7 h-7 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <Timer className="w-3.5 h-3.5 text-cyan-400" />
            </div>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight">390<span className="text-lg font-light text-white/40 ml-1">min</span></p>
          <div className="flex items-center gap-1.5 mt-2">
            <Activity className="w-3 h-3 text-cyan-400" />
            <span className="text-white/40 text-[11px] font-light">7 activities logged</span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 stat-accent-rose transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/40 text-xs font-light tracking-wide uppercase">Most Active</span>
            <div className="w-7 h-7 rounded-lg bg-rose-500/10 flex items-center justify-center">
              <Footprints className="w-3.5 h-3.5 text-rose-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-white tracking-tight">Jogging</p>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="text-white/40 text-[11px] font-light">6 sessions this month</span>
          </div>
        </div>
      </div>

      {/* Quick log bar */}
      <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
        <div className="flex items-center gap-2 text-white/50 text-sm font-light">
          <Calendar className="w-4 h-4 text-violet-400" />
          <span className="text-white/70 font-medium">07.02.2026</span>
        </div>
        <div className="h-6 w-px bg-white/10" />
        <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white/70 font-light outline-none appearance-none cursor-pointer flex-1 max-w-[200px]"
          style={{ fontFamily: 'Sora' }}>
          <option>Select activity...</option>
          <option>Jogging</option>
          <option>Swimming</option>
          <option>Football</option>
          <option>Yoga</option>
          <option>Cycling</option>
          <option>Hiking</option>
        </select>
        <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white/70 font-light outline-none appearance-none cursor-pointer"
          style={{ fontFamily: 'Sora' }}>
          <option>30 min</option>
          <option>45 min</option>
          <option>60 min</option>
          <option>90 min</option>
        </select>
        <button className="ml-auto bg-gradient-to-r from-violet-600 to-violet-500 text-white text-sm font-medium px-6 py-2 rounded-xl cursor-pointer transition-all duration-300 glow-btn hover:from-violet-500 hover:to-violet-400">
          Log Activity
        </button>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {/* Recent activities */}
        <div className="col-span-2 glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-white/80 tracking-wide">Recent Activities</h2>
            <button className="text-[11px] text-violet-400 font-medium flex items-center gap-1 cursor-pointer hover:text-violet-300 transition-colors">
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2.5">
            {activities.slice(0, 5).map((a) => {
              const ic = intensityColors[a.intensity]
              return (
                <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-200 group cursor-pointer">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                    {activityIcons[a.name] || <Activity className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/80">{a.name}</p>
                    <p className="text-[11px] text-white/30 font-light">{a.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-white/60">{a.duration}m</p>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full ${ic.bg}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${ic.dot}`} />
                    <span className={`text-[10px] font-medium ${ic.text}`}>{a.intensity}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Weekly chart */}
        <div className="col-span-3 glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-white/80 tracking-wide">Weekly Overview</h2>
            <span className="text-[11px] text-white/30 font-light">Minutes per day</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barCategoryGap="25%">
                <defs>
                  <linearGradient id="barGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#6d28d9" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 11, fontFamily: 'Sora' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.15)', fontSize: 10, fontFamily: 'Sora' }} width={30} />
                <Tooltip content={<CustomTooltipBar />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                <Bar dataKey="minutes" fill="url(#barGrad1)" radius={[8, 8, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

function AnalyticsTab() {
  const totalActivities = activityDistribution.reduce((s, d) => s + d.value, 0)
  const totalMinutes = monthlyTrend.reduce((s, d) => s + d.minutes, 0)
  const totalCategory = categoryDistribution.reduce((s, d) => s + d.value, 0)

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between mb-2">
        <div>
          <p className="text-white/30 text-xs font-light tracking-widest uppercase mb-2">Analytics</p>
          <h1 className="text-3xl font-bold text-white tracking-tight">Performance Overview</h1>
          <p className="text-white/40 text-sm font-light mt-1">Jan 19 - Feb 7, 2026</p>
        </div>
        <div className="glass-card rounded-xl px-4 py-2 text-xs text-white/50 font-light flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-violet-400" />
          Last 30 days
        </div>
      </div>

      {/* Top row: Distribution + Monthly Trend */}
      <div className="grid grid-cols-5 gap-4">
        {/* Activity Distribution — Nested Donut */}
        <div className="col-span-2 glass-card rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-white/80 tracking-wide mb-1">Activity Distribution</h2>
          <p className="text-[11px] text-white/30 font-light mb-4">Inner: active vs inactive &middot; Outer: by type</p>
          <div className="h-[220px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                {/* Inner ring — Active vs Inactive */}
                <Pie
                  data={activeVsInactive}
                  cx="50%" cy="50%"
                  innerRadius={30} outerRadius={50}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {activeVsInactive.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Pie>
                {/* Outer ring — Activity types */}
                <Pie
                  data={activityDistribution}
                  cx="50%" cy="50%"
                  innerRadius={58} outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {activityDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltipPie />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-lg font-bold text-white">30</p>
                <p className="text-[9px] text-white/30 font-light">days</p>
              </div>
            </div>
          </div>
          {/* Legend */}
          <div className="flex items-center gap-4 mt-3 mb-2">
            {activeVsInactive.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-[10px] text-white/50 font-light">{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {activityDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-[11px] text-white/40 font-light">{d.name}</span>
                <span className="text-[11px] text-white/60 font-medium ml-auto">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="col-span-3 glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-white/80 tracking-wide">Monthly Trend</h2>
            <span className="text-xs text-white/30 font-light">{totalMinutes} min total</span>
          </div>
          <p className="text-[11px] text-white/30 font-light mb-4">Weekly activity minutes</p>
          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="areaGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 11, fontFamily: 'Sora' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.15)', fontSize: 10, fontFamily: 'Sora' }} width={35} />
                <Tooltip content={<CustomTooltipArea />} />
                <Area type="monotone" dataKey="minutes" stroke="#8b5cf6" strokeWidth={2} fill="url(#areaGrad1)" dot={{ r: 4, fill: '#8b5cf6', stroke: '#08080f', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#a78bfa', stroke: '#08080f', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Middle row: Category Breakdown + Heatmap */}
      <div className="grid grid-cols-5 gap-4">
        {/* Category breakdown */}
        <div className="col-span-2 glass-card rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-white/80 tracking-wide mb-1">Categories</h2>
          <p className="text-[11px] text-white/30 font-light mb-5">Activity breakdown by category</p>
          <div className="space-y-4">
            {categoryDistribution.map((cat) => {
              const pct = Math.round((cat.value / totalCategory) * 100)
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-white/60 font-medium">{cat.name}</span>
                    <span className="text-xs text-white/30 font-light">{cat.value} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden">
                    <div
                      className="h-full rounded-full category-bar"
                      style={{ width: `${pct}%`, backgroundColor: cat.color, boxShadow: `0 0 8px ${cat.color}40` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Heatmap */}
        <div className="col-span-3 glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-semibold text-white/80 tracking-wide">Activity Heatmap</h2>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-white/20 font-light">Less</span>
              {heatmapColors.map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-[3px]" style={{ backgroundColor: c, border: i === 0 ? '1px solid rgba(255,255,255,0.06)' : 'none' }} />
              ))}
              <span className="text-[10px] text-white/20 font-light">More</span>
            </div>
          </div>
          <p className="text-[11px] text-white/30 font-light mb-4">Last 4 weeks</p>
          <div className="grid grid-cols-7 gap-1.5">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
              <div key={d} className="text-center text-[10px] text-white/20 font-light pb-1">{d}</div>
            ))}
            {heatmapData.map((val, i) => (
              <div
                key={i}
                className="aspect-square rounded-[4px] transition-all duration-200 hover:scale-110 cursor-pointer"
                style={{
                  backgroundColor: heatmapColors[val],
                  border: val === 0 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                }}
                title={`${val} activities`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: Peak Hours */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-sm font-semibold text-white/80 tracking-wide">Peak Hours</h2>
          <span className="text-[11px] text-white/30 font-light">Most active at 6pm</span>
        </div>
        <p className="text-[11px] text-white/30 font-light mb-4">Activity count by time of day</p>
        <div className="h-[140px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyActivity} barCategoryGap="15%">
              <defs>
                <linearGradient id="barGradHourly" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9, fontFamily: 'Sora' }} interval={1} />
              <YAxis hide />
              <Tooltip content={<CustomTooltipHourly />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Bar dataKey="count" fill="url(#barGradHourly)" radius={[4, 4, 2, 2]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
