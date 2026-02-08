import { useState } from 'react'
import { motion } from 'motion/react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, RadialBarChart, RadialBar,
} from 'recharts'
import {
  LayoutDashboard, ScrollText, Flame, Target, Clock, CalendarDays,
  Waves, Footprints, Bike, Mountain, Dribbble, Sun, TrendingUp,
  ChevronDown, Search, MoreHorizontal, ArrowUpRight, Plus,
} from 'lucide-react'
import {
  activities, weeklyData, monthlyTrend, activityDistribution,
  categoryDistribution, streakData, hourlyActivity,
  activeVsInactive,
  type Activity,
} from '../../data/mockData'

/* ─── palette (spring — from design 4) ─── */

const activityIcons: Record<string, React.ReactNode> = {
  Jogging: <Footprints className="w-4 h-4" />,
  Swimming: <Waves className="w-4 h-4" />,
  Cycling: <Bike className="w-4 h-4" />,
  Football: <Dribbble className="w-4 h-4" />,
  Yoga: <Sun className="w-4 h-4" />,
  Hiking: <Mountain className="w-4 h-4" />,
}

const activityColors: Record<string, string> = {
  Jogging: '#D4764E',
  Swimming: '#5085BE',
  Cycling: '#1E7A4E',
  Football: '#CD6078',
  Yoga: '#D4A03C',
  Hiking: '#5BA37C',
}

const piePalette = ['#D4764E', '#5085BE', '#1E7A4E', '#D4A03C', '#CD6078', '#5BA37C']
const catPalette: Record<string, string> = {
  Cardio: '#CD6078',
  Sports: '#1E7A4E',
  Flexibility: '#D4A03C',
  Outdoor: '#5085BE',
}

const intensityLabel = { low: 'Easy', medium: 'Moderate', high: 'Intense' }
const goalData = [{ name: 'progress', value: 72, fill: '#5085BE' }]

const FONT = "'Bricolage Grotesque', sans-serif"

/* ─── animation variants ─── */

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
}

/* ─── tooltips ─── */

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ fontFamily: FONT, borderLeft: '3px solid #5085BE' }} className="rounded-xl border border-slate-200/60 bg-white pl-3 pr-3.5 py-2 shadow-xl shadow-slate-200/40">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-700">{payload[0].value} min</p>
    </div>
  )
}

function AreaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ fontFamily: FONT, borderLeft: '3px solid #1E7A4E' }} className="rounded-xl border border-slate-200/60 bg-white pl-3 pr-3.5 py-2 shadow-xl shadow-slate-200/40">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-700">{payload[0].value} min</p>
    </div>
  )
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ fontFamily: FONT, borderLeft: `3px solid ${piePalette[0]}` }} className="rounded-xl border border-slate-200/60 bg-white pl-3 pr-3.5 py-2 shadow-xl shadow-slate-200/40">
      <p className="text-[11px] text-slate-400">{payload[0].name}</p>
      <p className="text-sm font-semibold text-slate-700">{payload[0].value}</p>
    </div>
  )
}

/* ─── main ─── */

export default function Design2() {
  const [tab, setTab] = useState<'overview' | 'history'>('overview')

  return (
    <div className="min-h-screen" style={{ fontFamily: FONT, background: 'linear-gradient(150deg, #F1F3F6 0%, #F4F1EB 28%, #FAF5EE 48%, #EFF5F0 68%, #F5EFEA 100%)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');

        .terrain-card {
          background: #FEFDFB;
          border: 1px solid #E2EBF3;
          border-radius: 18px;
          transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          box-shadow: 0 1px 3px rgba(80,133,190,0.04), 0 1px 2px rgba(0,0,0,0.02);
        }
        .terrain-card:hover {
          border-color: #C4D5E8;
          box-shadow: 0 12px 32px rgba(80,133,190,0.1), 0 4px 12px rgba(0,0,0,0.03);
          transform: translateY(-2px);
        }
        .tab-terrain-active {
          background: linear-gradient(135deg, #5085BE, #4272A8);
          color: white;
          box-shadow: 0 3px 16px rgba(80,133,190,0.35);
        }
        .tab-terrain-inactive { color: #94a3b8; }
        .tab-terrain-inactive:hover { background: #EDF3FA; color: #64748b; }

        .activity-row { transition: all 0.2s ease; }
        .activity-row:hover { background: rgba(237,243,250,0.45); }

        .accent-stripe {
          background: repeating-linear-gradient(
            -45deg, transparent, transparent 4px,
            rgba(80,133,190,0.035) 4px, rgba(80,133,190,0.035) 8px
          );
        }

        .heading-gradient {
          background: linear-gradient(135deg, #1e293b 40%, #5085BE);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .stat-accent {
          position: relative;
          overflow: hidden;
        }
        .stat-accent::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          border-radius: 18px 18px 0 0;
          background: var(--accent-color);
          opacity: 0.7;
        }
      `}</style>

      {/* Empty — gradient is on the root element */}

      <div className="relative z-10 flex min-h-screen">
        {/* ───────── sidebar ───────── */}
        <aside className="w-[260px] p-6 flex flex-col flex-shrink-0 relative z-10"
          style={{ background: '#F8FAFC', borderRight: '1px solid #E2EBF3' }}>

          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-md"
              style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)', boxShadow: '0 4px 14px rgba(80,133,190,0.3)' }}>
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 tracking-tight">Terrain</h1>
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase" style={{ color: '#5085BE' }}>Activity Tracker</p>
            </div>
          </div>

          {/* Tabs */}
          <nav className="space-y-1.5 mb-8">
            <button
              onClick={() => setTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${tab === 'overview' ? 'tab-terrain-active' : 'tab-terrain-inactive'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setTab('history')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${tab === 'history' ? 'tab-terrain-active' : 'tab-terrain-inactive'}`}
            >
              <ScrollText className="w-4 h-4" />
              History
            </button>
          </nav>

          {/* Weekly goal */}
          <div className="terrain-card p-4 mb-6">
            <p className="text-[10px] text-slate-400 font-semibold tracking-[0.18em] uppercase mb-3">Weekly Goal</p>
            <div className="flex items-center gap-3">
              <div className="w-16 h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" data={goalData} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#EDF3FA' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800" style={{ fontVariantNumeric: 'tabular-nums' }}>72%</p>
                <p className="text-[11px] text-slate-400">5 of 7 days</p>
              </div>
            </div>
          </div>

          {/* Streak */}
          <div className="terrain-card p-4 accent-stripe">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4" style={{ color: '#D4764E' }} />
              <p className="text-xs font-semibold text-slate-700">Active Streak</p>
            </div>
            <p className="text-3xl font-bold text-slate-800 mb-0.5" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {streakData.current} <span className="text-sm font-normal text-slate-400">days</span>
            </p>
            <p className="text-[11px] text-slate-400">Personal best: {streakData.longest} days</p>
          </div>

          {/* User */}
          <div className="mt-auto pt-6" style={{ borderTop: '1px solid rgba(80,133,190,0.1)' }}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm"
                style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)' }}>SW</div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Stanislaw W.</p>
                <p className="text-[11px] text-slate-400">Active member</p>
              </div>
            </div>
          </div>
        </aside>

        {/* ───────── main ───────── */}
        <main className="flex-1 p-8 overflow-y-auto max-h-screen relative z-10">
          {tab === 'overview' ? <OverviewTab /> : <HistoryTab />}
        </main>
      </div>
    </div>
  )
}

/* ─── overview ─── */

const statAccents = ['#5085BE', '#1E7A4E', '#D4A03C', '#D4764E']

function OverviewTab() {
  const totalCat = categoryDistribution.reduce((s, d) => s + d.value, 0)

  return (
    <div className="max-w-[960px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex items-end justify-between mb-8"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-1.5" style={{ color: '#5085BE' }}>Saturday, Feb 7</p>
          <h1 className="text-3xl font-extrabold tracking-tight heading-gradient">Good morning, Stanislaw</h1>
        </div>
        <button
          className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer hover:brightness-110 active:scale-[0.97]"
          style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)', boxShadow: '0 4px 14px rgba(80,133,190,0.3)' }}
        >
          <Plus className="w-4 h-4" />
          Log Activity
        </button>
      </motion.div>

      {/* Bento grid */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-12 gap-4"
      >
        {/* ── stat cards ── */}
        <motion.div variants={fadeUp} className="col-span-3 terrain-card p-5 stat-accent" style={{ '--accent-color': statAccents[0] } as React.CSSProperties}>
          <p className="text-[10px] text-slate-400 font-semibold tracking-[0.18em] uppercase mb-3">Total</p>
          <p className="text-4xl font-extrabold text-slate-800 tracking-tight" style={{ fontVariantNumeric: 'tabular-nums' }}>20</p>
          <div className="flex items-center gap-1 mt-1.5">
            <ArrowUpRight className="w-3 h-3 text-emerald-500" />
            <span className="text-[11px] font-semibold text-emerald-500">+12%</span>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="col-span-3 terrain-card p-5 stat-accent" style={{ '--accent-color': statAccents[1] } as React.CSSProperties}>
          <p className="text-[10px] text-slate-400 font-semibold tracking-[0.18em] uppercase mb-3">This Week</p>
          <p className="text-4xl font-extrabold text-slate-800 tracking-tight" style={{ fontVariantNumeric: 'tabular-nums' }}>7</p>
          <p className="text-[11px] text-slate-400 mt-1.5">390 min total</p>
        </motion.div>

        <motion.div variants={fadeUp} className="col-span-3 terrain-card p-5 stat-accent" style={{ '--accent-color': statAccents[2] } as React.CSSProperties}>
          <p className="text-[10px] text-slate-400 font-semibold tracking-[0.18em] uppercase mb-3">Avg Duration</p>
          <p className="text-4xl font-extrabold text-slate-800 tracking-tight" style={{ fontVariantNumeric: 'tabular-nums' }}>56<span className="text-lg font-normal text-slate-400">m</span></p>
          <p className="text-[11px] text-slate-400 mt-1.5">Per session</p>
        </motion.div>

        <motion.div variants={fadeUp} className="col-span-3 terrain-card p-5 stat-accent" style={{ '--accent-color': statAccents[3] } as React.CSSProperties}>
          <p className="text-[10px] text-slate-400 font-semibold tracking-[0.18em] uppercase mb-3">Top Activity</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EDF3FA', color: '#5085BE' }}>
              <Footprints className="w-4 h-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800">Jogging</p>
              <p className="text-[11px] text-slate-400">6 sessions</p>
            </div>
          </div>
        </motion.div>

        {/* ── weekly chart ── */}
        <motion.div variants={fadeUp} className="col-span-8 terrain-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-700">Weekly Activity</h2>
              <p className="text-[11px] text-slate-400">Minutes per day</p>
            </div>
            <button className="text-[11px] text-slate-400 flex items-center gap-1 cursor-pointer hover:text-slate-600 transition-colors">
              This week <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barCategoryGap="20%">
                <defs>
                  <linearGradient id="barGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5085BE" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#5085BE" stopOpacity={0.35} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'Bricolage Grotesque' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#cbd5e1', fontSize: 10, fontFamily: 'Bricolage Grotesque' }} width={28} />
                <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(80,133,190,0.04)' }} />
                <Bar dataKey="minutes" fill="url(#barGrad2)" radius={[10, 10, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── distribution donut ── */}
        <motion.div variants={fadeUp} className="col-span-4 terrain-card p-5">
          <h2 className="text-sm font-bold text-slate-700 mb-1">Distribution</h2>
          <p className="text-[11px] text-slate-400 mb-2">Inner: active vs off &middot; Outer: by type</p>
          <div className="h-[170px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={activeVsInactive} cx="50%" cy="50%" innerRadius={22} outerRadius={38} paddingAngle={2} dataKey="value" stroke="none">
                  {activeVsInactive.map((_entry, i) => (
                    <Cell key={i} fill={i === 0 ? '#1E7A4E' : '#e2e8f0'} fillOpacity={0.8} />
                  ))}
                </Pie>
                <Pie data={activityDistribution} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={2} dataKey="value" stroke="none">
                  {activityDistribution.map((_, i) => (
                    <Cell key={i} fill={piePalette[i % piePalette.length]} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-base font-bold text-slate-700">30d</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-2 mb-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#1E7A4E]" />
              <span className="text-[10px] text-slate-400">Active (20)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-slate-200" />
              <span className="text-[10px] text-slate-400">Off (10)</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            {activityDistribution.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: piePalette[i % piePalette.length] }} />
                <span className="text-[10px] text-slate-500 truncate">{d.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── monthly trend ── */}
        <motion.div variants={fadeUp} className="col-span-7 terrain-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-700">Monthly Trend</h2>
              <p className="text-[11px] text-slate-400">Weekly totals</p>
            </div>
          </div>
          <div className="h-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E7A4E" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#1E7A4E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'Bricolage Grotesque' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#cbd5e1', fontSize: 10, fontFamily: 'Bricolage Grotesque' }} width={30} />
                <Tooltip content={<AreaTooltip />} />
                <Area type="monotone" dataKey="minutes" stroke="#1E7A4E" strokeWidth={2.5} fill="url(#areaGrad2)" dot={{ r: 4, fill: '#1E7A4E', stroke: '#FAF5EE', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── categories ── */}
        <motion.div variants={fadeUp} className="col-span-5 terrain-card p-5">
          <h2 className="text-sm font-bold text-slate-700 mb-1">Categories</h2>
          <p className="text-[11px] text-slate-400 mb-5">By type</p>
          <div className="space-y-3.5">
            {categoryDistribution.map((cat) => {
              const pct = Math.round((cat.value / totalCat) * 100)
              const color = catPalette[cat.name] || '#5085BE'
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-slate-600">{cat.name}</span>
                    <span className="text-[11px] text-slate-400" style={{ fontVariantNumeric: 'tabular-nums' }}>{pct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: '#EDF3FA' }}>
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* ── recent activities ── */}
        <motion.div variants={fadeUp} className="col-span-12 terrain-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-700">Recent Activities</h2>
            <button className="text-[11px] font-semibold cursor-pointer hover:brightness-110 transition-all" style={{ color: '#5085BE' }}>
              View all
            </button>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {activities.slice(0, 5).map((a) => {
              const color = activityColors[a.name] || '#5085BE'
              return (
                <div
                  key={a.id}
                  className="rounded-xl border p-4 transition-all cursor-pointer group bg-[#FEFDFB] hover:shadow-lg hover:shadow-slate-200/40"
                  style={{ borderColor: '#E2EBF3', borderLeftWidth: 3, borderLeftColor: color }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}12`, color }}>
                      {activityIcons[a.name]}
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: a.intensity === 'high' ? '#FDE8E0' : a.intensity === 'medium' ? '#EDF3FA' : '#E8F5E0',
                        color: a.intensity === 'high' ? '#CD6078' : a.intensity === 'medium' ? '#5085BE' : '#1E7A4E',
                      }}>
                      {intensityLabel[a.intensity]}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-700 mb-0.5">{a.name}</p>
                  <p className="text-[11px] text-slate-400">{a.date}</p>
                  <div className="flex items-center gap-1 mt-2 text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span className="text-[11px]">{a.duration} min</span>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

/* ─── history ─── */

function HistoryTab() {
  const [search, setSearch] = useState('')
  const filtered = activities.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.date.includes(search)
  )

  const grouped = filtered.reduce<Record<string, Activity[]>>((acc, a) => {
    const month = a.date.substring(0, 7)
    if (!acc[month]) acc[month] = []
    acc[month].push(a)
    return acc
  }, {})

  return (
    <div className="max-w-[960px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex items-end justify-between mb-8"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-1.5" style={{ color: '#5085BE' }}>Activity Log</p>
          <h1 className="text-3xl font-extrabold tracking-tight heading-gradient">History</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activities..."
              className="pl-9 pr-4 py-2.5 rounded-xl border bg-white text-sm text-slate-600 placeholder:text-slate-300 outline-none focus:ring-2 w-[240px] transition-all"
              style={{
                fontFamily: FONT,
                borderColor: 'rgba(80,133,190,0.2)',
                // focus styles handled via class below
              }}
              onFocus={(e) => { e.target.style.borderColor = '#5085BE'; e.target.style.boxShadow = '0 0 0 3px rgba(80,133,190,0.1)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(80,133,190,0.2)'; e.target.style.boxShadow = 'none' }}
            />
          </div>
          <button
            className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer hover:brightness-110 active:scale-[0.97]"
            style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)', boxShadow: '0 4px 14px rgba(80,133,190,0.3)' }}
          >
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </motion.div>

      {/* Summary strip */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-4 gap-4 mb-6"
      >
        <motion.div variants={fadeUp} className="terrain-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#EDF3FA', color: '#5085BE' }}>
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800" style={{ fontVariantNumeric: 'tabular-nums' }}>{activities.length}</p>
            <p className="text-[10px] text-slate-400 tracking-[0.18em] uppercase font-semibold">All Time</p>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="terrain-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#E8F5E0', color: '#1E7A4E' }}>
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800" style={{ fontVariantNumeric: 'tabular-nums' }}>1,127</p>
            <p className="text-[10px] text-slate-400 tracking-[0.18em] uppercase font-semibold">Total Min</p>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="terrain-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FDE8E0', color: '#CD6078' }}>
            <Target className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800" style={{ fontVariantNumeric: 'tabular-nums' }}>6</p>
            <p className="text-[10px] text-slate-400 tracking-[0.18em] uppercase font-semibold">Activities</p>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} className="terrain-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FDF5ED', color: '#D4A03C' }}>
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800" style={{ fontVariantNumeric: 'tabular-nums' }}>56m</p>
            <p className="text-[10px] text-slate-400 tracking-[0.18em] uppercase font-semibold">Avg Length</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Activity list */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="terrain-card overflow-hidden"
      >
        {Object.entries(grouped).map(([month, acts]) => (
          <div key={month}>
            <div className="px-5 py-3 border-b" style={{ backgroundColor: 'rgba(237,243,250,0.45)', borderColor: 'rgba(80,133,190,0.1)' }}>
              <p className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: '#5085BE' }}>
                {new Date(month + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
            </div>
            {acts.map((a, i) => (
              <div key={a.id} className={`activity-row flex items-center gap-4 px-5 py-3.5 ${i < acts.length - 1 ? 'border-b' : ''}`} style={{ borderColor: 'rgba(80,133,190,0.07)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${activityColors[a.name] || '#5085BE'}12`, color: activityColors[a.name] || '#5085BE' }}>
                  {activityIcons[a.name]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700">{a.name}</p>
                  {a.description && <p className="text-[11px] text-slate-400 truncate">{a.description}</p>}
                </div>
                <span className="text-[11px] text-slate-400 font-medium w-20" style={{ fontVariantNumeric: 'tabular-nums' }}>{a.date.substring(5)}</span>
                <span className="text-[11px] text-slate-500 font-semibold w-14 text-right" style={{ fontVariantNumeric: 'tabular-nums' }}>{a.duration}m</span>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full w-20 text-center"
                  style={{
                    backgroundColor: a.intensity === 'high' ? '#FDE8E0' : a.intensity === 'medium' ? '#EDF3FA' : '#E8F5E0',
                    color: a.intensity === 'high' ? '#CD6078' : a.intensity === 'medium' ? '#5085BE' : '#1E7A4E',
                  }}>
                  {intensityLabel[a.intensity]}
                </span>
                <button className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-300 hover:text-slate-500 transition-colors cursor-pointer">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
