import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, RadialBarChart, RadialBar,
} from 'recharts'
import {
  LayoutDashboard, ScrollText, Flame, Target, Clock, CalendarDays,
  Waves, Footprints, Bike, Mountain, Dribbble, Sun, TrendingUp,
  ChevronDown, Search, MoreHorizontal, ArrowUpRight, Plus, Flower2,
} from 'lucide-react'
import {
  activities, weeklyData, monthlyTrend, activityDistribution,
  categoryDistribution, streakData, activeVsInactive,
  type Activity,
} from '../../data/mockData'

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

const intensityLabel = { low: 'Easy', medium: 'Moderate', high: 'Intense' }

const goalData = [{ name: 'progress', value: 72, fill: '#5085BE' }]

// True Spring pie palette
const piePalette = ['#D4764E', '#5085BE', '#1E7A4E', '#D4A03C', '#CD6078', '#5BA37C']
const catPalette: Record<string, string> = {
  Cardio: '#CD6078',
  Sports: '#1E7A4E',
  Flexibility: '#D4A03C',
  Outdoor: '#5085BE',
}

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-blue-200/60 bg-white px-3 py-2 shadow-lg" style={{ fontFamily: 'Sora' }}>
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-700">{payload[0].value} min</p>
    </div>
  )
}

function AreaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-blue-200/60 bg-white px-3 py-2 shadow-lg" style={{ fontFamily: 'Sora' }}>
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-700">{payload[0].value} min</p>
    </div>
  )
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-blue-200/60 bg-white px-3 py-2 shadow-lg" style={{ fontFamily: 'Sora' }}>
      <p className="text-[11px] text-slate-400">{payload[0].name}</p>
      <p className="text-sm font-semibold text-slate-700">{payload[0].value}</p>
    </div>
  )
}

export default function Design4() {
  const [tab, setTab] = useState<'overview' | 'history'>('overview')

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Sora', background: '#FAF5EE' }}>
      <style>{`
        .bloom-card {
          background: white;
          border: 1px solid #D8E4EE;
          border-radius: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .bloom-card:hover {
          border-color: #B8D0E4;
          box-shadow: 0 8px 30px rgba(80,133,190,0.08);
        }
        .tab-spring-active {
          background: linear-gradient(135deg, #5085BE, #4272A8);
          color: white;
          box-shadow: 0 2px 12px rgba(80,133,190,0.35);
        }
        .tab-spring-inactive {
          color: #9ca3af;
        }
        .tab-spring-inactive:hover {
          background: #EDF3FA;
          color: #6b7280;
        }
        .activity-row {
          transition: all 0.2s ease;
        }
        .activity-row:hover {
          background: #FEFBF6;
        }
        .accent-bloom {
          background: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 4px,
            rgba(80,133,190,0.04) 4px,
            rgba(80,133,190,0.04) 8px
          );
        }
        /* Floating petal decorations */
        @keyframes petal-float-1 {
          0%, 100% { transform: translate(0,0) rotate(0deg); opacity: 0.15; }
          50% { transform: translate(15px, -20px) rotate(45deg); opacity: 0.25; }
        }
        @keyframes petal-float-2 {
          0%, 100% { transform: translate(0,0) rotate(0deg); opacity: 0.1; }
          50% { transform: translate(-20px, 15px) rotate(-30deg); opacity: 0.2; }
        }
      `}</style>

      <div className="relative z-10 flex min-h-screen">
        {/* Floating petal decorations */}
        <div className="fixed pointer-events-none z-0 overflow-hidden inset-0">
          <div className="absolute w-32 h-32 rounded-full top-[10%] right-[8%] opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(80,133,190,0.2) 0%, transparent 70%)', animation: 'petal-float-1 8s ease-in-out infinite' }} />
          <div className="absolute w-40 h-40 rounded-full bottom-[15%] left-[5%] opacity-15"
            style={{ background: 'radial-gradient(circle, rgba(30,122,78,0.18) 0%, transparent 70%)', animation: 'petal-float-2 10s ease-in-out infinite' }} />
          <div className="absolute w-24 h-24 rounded-full top-[45%] right-[25%] opacity-10"
            style={{ background: 'radial-gradient(circle, rgba(212,118,78,0.15) 0%, transparent 70%)', animation: 'petal-float-1 12s ease-in-out infinite reverse' }} />
        </div>

        {/* Left panel / sidebar */}
        <aside className="w-[260px] border-r border-blue-100/60 bg-white/60 backdrop-blur-sm p-6 flex flex-col flex-shrink-0 relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)' }}>
              <Flower2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 tracking-tight">Bloom</h1>
              <p className="text-[10px] font-medium tracking-widest uppercase" style={{ color: '#5085BE' }}>Activity Tracker</p>
            </div>
          </div>

          {/* Tabs */}
          <nav className="space-y-1.5 mb-8">
            <button
              onClick={() => setTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${tab === 'overview' ? 'tab-spring-active' : 'tab-spring-inactive'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setTab('history')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${tab === 'history' ? 'tab-spring-active' : 'tab-spring-inactive'}`}
            >
              <ScrollText className="w-4 h-4" />
              History
            </button>
          </nav>

          {/* Weekly goal card */}
          <div className="bloom-card p-4 mb-6">
            <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mb-3">Weekly Goal</p>
            <div className="flex items-center gap-3">
              <div className="w-16 h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" data={goalData} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#EDF3FA' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">72%</p>
                <p className="text-[11px] text-slate-400">5 of 7 days</p>
              </div>
            </div>
          </div>

          {/* Streak */}
          <div className="bloom-card p-4 accent-bloom">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4" style={{ color: '#D4764E' }} />
              <p className="text-xs font-semibold text-slate-700">Active Streak</p>
            </div>
            <p className="text-3xl font-bold text-slate-800 mb-0.5">{streakData.current} <span className="text-sm font-normal text-slate-400">days</span></p>
            <p className="text-[11px] text-slate-400">Personal best: {streakData.longest} days</p>
          </div>

          {/* User */}
          <div className="mt-auto pt-6 border-t border-blue-100/40">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)' }}>SW</div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Stanislaw W.</p>
                <p className="text-[11px] text-slate-400">Active member</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-8 overflow-y-auto max-h-screen relative z-10">
          {tab === 'overview' ? <OverviewTab /> : <HistoryTab />}
        </main>
      </div>
    </div>
  )
}

function OverviewTab() {
  const totalCat = categoryDistribution.reduce((s, d) => s + d.value, 0)

  return (
    <div className="max-w-[960px] mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase mb-1.5" style={{ color: '#5085BE' }}>Saturday, Feb 7</p>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Good morning, Stanislaw</h1>
        </div>
        <button className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm" style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)', boxShadow: '0 2px 8px rgba(80,133,190,0.3)' }}>
          <Plus className="w-4 h-4" />
          Log Activity
        </button>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Stat cards — top row */}
        <div className="col-span-3 bloom-card p-5">
          <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mb-3">Total</p>
          <p className="text-4xl font-bold text-slate-800 tracking-tight">20</p>
          <div className="flex items-center gap-1 mt-1.5">
            <ArrowUpRight className="w-3 h-3 text-emerald-500" />
            <span className="text-[11px] font-semibold text-emerald-500">+12%</span>
          </div>
        </div>

        <div className="col-span-3 bloom-card p-5">
          <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mb-3">This Week</p>
          <p className="text-4xl font-bold text-slate-800 tracking-tight">7</p>
          <p className="text-[11px] text-slate-400 mt-1.5">390 min total</p>
        </div>

        <div className="col-span-3 bloom-card p-5">
          <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mb-3">Avg Duration</p>
          <p className="text-4xl font-bold text-slate-800 tracking-tight">56<span className="text-lg font-normal text-slate-400">m</span></p>
          <p className="text-[11px] text-slate-400 mt-1.5">Per session</p>
        </div>

        <div className="col-span-3 bloom-card p-5">
          <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mb-3">Top Activity</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EDF3FA', color: '#5085BE' }}>
              <Footprints className="w-4 h-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800">Jogging</p>
              <p className="text-[11px] text-slate-400">6 sessions</p>
            </div>
          </div>
        </div>

        {/* Weekly chart — large bento */}
        <div className="col-span-8 bloom-card p-5">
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
                  <linearGradient id="springBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5085BE" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#5085BE" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'Sora' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#cbd5e1', fontSize: 10, fontFamily: 'Sora' }} width={28} />
                <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(80,133,190,0.04)' }} />
                <Bar dataKey="minutes" fill="url(#springBar)" radius={[10, 10, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution donut — Nested */}
        <div className="col-span-4 bloom-card p-5">
          <h2 className="text-sm font-bold text-slate-700 mb-1">Distribution</h2>
          <p className="text-[11px] text-slate-400 mb-2">Active vs off &middot; By type</p>
          <div className="h-[170px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={activeVsInactive} cx="50%" cy="50%" innerRadius={22} outerRadius={38} paddingAngle={2} dataKey="value" stroke="none">
                  {activeVsInactive.map((entry, i) => (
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
        </div>

        {/* Monthly trend */}
        <div className="col-span-7 bloom-card p-5">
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
                  <linearGradient id="springArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E7A4E" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#1E7A4E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'Sora' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#cbd5e1', fontSize: 10, fontFamily: 'Sora' }} width={30} />
                <Tooltip content={<AreaTooltip />} />
                <Area type="monotone" dataKey="minutes" stroke="#1E7A4E" strokeWidth={2.5} fill="url(#springArea)" dot={{ r: 4, fill: '#1E7A4E', stroke: '#FAF5EE', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category bars */}
        <div className="col-span-5 bloom-card p-5">
          <h2 className="text-sm font-bold text-slate-700 mb-1">Categories</h2>
          <p className="text-[11px] text-slate-400 mb-5">By type</p>
          <div className="space-y-3.5">
            {categoryDistribution.map((cat) => {
              const pct = Math.round((cat.value / totalCat) * 100)
              const color = catPalette[cat.name] || '#e06c9a'
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-slate-600">{cat.name}</span>
                    <span className="text-[11px] text-slate-400">{pct}%</span>
                  </div>
                    <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ backgroundColor: '#EDF3FA' }}>
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent activities compact */}
        <div className="col-span-12 bloom-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-700">Recent Activities</h2>
            <button className="text-[11px] font-semibold cursor-pointer transition-colors" style={{ color: '#5085BE' }}>
              View all
            </button>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {activities.slice(0, 5).map((a) => (
              <div key={a.id} className="rounded-xl border border-blue-100/60 p-4 hover:border-blue-300 transition-all cursor-pointer group bg-white">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${activityColors[a.name]}15`, color: activityColors[a.name] }}>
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
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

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
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase mb-1.5" style={{ color: '#5085BE' }}>Activity Log</p>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">History</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activities..."
              className="pl-9 pr-4 py-2.5 rounded-xl border border-blue-200/60 bg-white text-sm text-slate-600 placeholder:text-slate-300 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 w-[240px] transition-all"
              style={{ fontFamily: 'Sora' }}
            />
          </div>
          <button className="flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm" style={{ background: 'linear-gradient(135deg, #5085BE, #4272A8)', boxShadow: '0 2px 8px rgba(80,133,190,0.3)' }}>
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bloom-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#EDF3FA', color: '#5085BE' }}>
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{activities.length}</p>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase font-semibold">All Time</p>
          </div>
        </div>
        <div className="bloom-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#E8F5E0', color: '#1E7A4E' }}>
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">1,127</p>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase font-semibold">Total Min</p>
          </div>
        </div>
        <div className="bloom-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FDE8E0', color: '#CD6078' }}>
            <Target className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">6</p>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase font-semibold">Activities</p>
          </div>
        </div>
        <div className="bloom-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FDF5ED', color: '#D4A03C' }}>
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">56m</p>
            <p className="text-[10px] text-slate-400 tracking-widest uppercase font-semibold">Avg Length</p>
          </div>
        </div>
      </div>

      {/* Activity list */}
      <div className="bloom-card overflow-hidden">
        {Object.entries(grouped).map(([month, acts]) => (
          <div key={month}>
            <div className="px-5 py-3 border-b" style={{ backgroundColor: 'rgba(237,243,250,0.5)', borderColor: 'rgba(80,133,190,0.12)' }}>
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: '#5085BE' }}>
                {new Date(month + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
            </div>
            {acts.map((a, i) => (
              <div key={a.id} className={`activity-row flex items-center gap-4 px-5 py-3.5 ${i < acts.length - 1 ? 'border-b border-blue-50' : ''}`}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${activityColors[a.name]}12`, color: activityColors[a.name] }}>
                  {activityIcons[a.name]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700">{a.name}</p>
                  {a.description && <p className="text-[11px] text-slate-400 truncate">{a.description}</p>}
                </div>
                <span className="text-[11px] text-slate-400 font-medium w-20">{a.date.substring(5)}</span>
                <span className="text-[11px] text-slate-500 font-semibold w-14 text-right">{a.duration}m</span>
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
      </div>
    </div>
  )
}
