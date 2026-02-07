import { useState } from 'react'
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

const activityIcons: Record<string, React.ReactNode> = {
  Jogging: <Footprints className="w-4 h-4" />,
  Swimming: <Waves className="w-4 h-4" />,
  Cycling: <Bike className="w-4 h-4" />,
  Football: <Dribbble className="w-4 h-4" />,
  Yoga: <Sun className="w-4 h-4" />,
  Hiking: <Mountain className="w-4 h-4" />,
}

const activityColors: Record<string, string> = {
  Jogging: '#b45309',
  Swimming: '#0e7490',
  Cycling: '#b91c1c',
  Football: '#4d7c0f',
  Yoga: '#7e22ce',
  Hiking: '#c2410c',
}

const intensityLabel = { low: 'Easy', medium: 'Moderate', high: 'Intense' }

const goalData = [{ name: 'progress', value: 72, fill: '#b45309' }]

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-stone-200 bg-white px-3 py-2 shadow-lg" style={{ fontFamily: 'Space Grotesk' }}>
      <p className="text-[11px] text-stone-400">{label}</p>
      <p className="text-sm font-semibold text-stone-800">{payload[0].value} min</p>
    </div>
  )
}

function AreaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-stone-200 bg-white px-3 py-2 shadow-lg" style={{ fontFamily: 'Space Grotesk' }}>
      <p className="text-[11px] text-stone-400">{label}</p>
      <p className="text-sm font-semibold text-stone-800">{payload[0].value} min</p>
    </div>
  )
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-stone-200 bg-white px-3 py-2 shadow-lg" style={{ fontFamily: 'Space Grotesk' }}>
      <p className="text-[11px] text-stone-400">{payload[0].name}</p>
      <p className="text-sm font-semibold text-stone-800">{payload[0].value}</p>
    </div>
  )
}

const piePalette = ['#b45309', '#0e7490', '#4d7c0f', '#7e22ce', '#c2410c', '#b91c1c']

export default function Design2() {
  const [tab, setTab] = useState<'overview' | 'history'>('overview')

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Space Grotesk', background: '#faf6f1' }}>
      <style>{`
        .bento-card {
          background: white;
          border: 1px solid #e7e0d8;
          border-radius: 20px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .bento-card:hover {
          border-color: #d4c8bb;
          box-shadow: 0 8px 30px rgba(120,90,50,0.06);
        }
        .grain-overlay {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none;
          z-index: 50;
          opacity: 0.3;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
        }
        .tab-active {
          background: #292118;
          color: #faf6f1;
        }
        .tab-inactive {
          color: #8c7c6c;
        }
        .tab-inactive:hover {
          background: #f0e8de;
          color: #5c4c3c;
        }
        .activity-row {
          transition: all 0.2s ease;
        }
        .activity-row:hover {
          background: #fdf9f4;
        }
        .accent-stripe {
          background: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 4px,
            rgba(180,83,9,0.04) 4px,
            rgba(180,83,9,0.04) 8px
          );
        }
      `}</style>

      <div className="grain-overlay" />

      <div className="relative z-10 flex min-h-screen">
        {/* Left panel / sidebar */}
        <aside className="w-[260px] border-r border-stone-200/80 bg-white/50 backdrop-blur-sm p-6 flex flex-col flex-shrink-0">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-2xl bg-amber-700 flex items-center justify-center">
              <Target className="w-5 h-5 text-amber-50" />
            </div>
            <div>
              <h1 className="text-base font-bold text-stone-900 tracking-tight">Terrain</h1>
              <p className="text-[10px] text-stone-400 font-medium tracking-widest uppercase">Activity Tracker</p>
            </div>
          </div>

          {/* Tabs */}
          <nav className="space-y-1 mb-8">
            <button
              onClick={() => setTab('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${tab === 'overview' ? 'tab-active' : 'tab-inactive'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setTab('history')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${tab === 'history' ? 'tab-active' : 'tab-inactive'}`}
            >
              <ScrollText className="w-4 h-4" />
              History
            </button>
          </nav>

          {/* Weekly goal card */}
          <div className="bento-card p-4 mb-6">
            <p className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase mb-3">Weekly Goal</p>
            <div className="flex items-center gap-3">
              <div className="w-16 h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" data={goalData} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#f0e8de' }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <p className="text-2xl font-bold text-stone-900">72%</p>
                <p className="text-[11px] text-stone-400">5 of 7 days</p>
              </div>
            </div>
          </div>

          {/* Streak */}
          <div className="bento-card p-4 accent-stripe">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-amber-600" />
              <p className="text-xs font-semibold text-stone-700">Active Streak</p>
            </div>
            <p className="text-3xl font-bold text-stone-900 mb-0.5">{streakData.current} <span className="text-sm font-normal text-stone-400">days</span></p>
            <p className="text-[11px] text-stone-400">Personal best: {streakData.longest} days</p>
          </div>

          {/* User */}
          <div className="mt-auto pt-6 border-t border-stone-200/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-xs font-bold text-amber-50">SW</div>
              <div>
                <p className="text-sm font-semibold text-stone-800">Stanislaw W.</p>
                <p className="text-[11px] text-stone-400">Active member</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-8 overflow-y-auto max-h-screen">
          {tab === 'overview' ? <OverviewTab /> : <HistoryTab />}
        </main>
      </div>
    </div>
  )
}

function OverviewTab() {
  const totalCat = categoryDistribution.reduce((s, d) => s + d.value, 0)
  const catPalette: Record<string, string> = { Cardio: '#b45309', Sports: '#4d7c0f', Flexibility: '#7e22ce', Outdoor: '#0e7490' }

  return (
    <div className="max-w-[960px] mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-stone-400 text-xs font-semibold tracking-widest uppercase mb-1.5">Saturday, Feb 7</p>
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">Good morning, Stanislaw</h1>
        </div>
        <button className="flex items-center gap-2 bg-amber-700 text-amber-50 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-amber-800 transition-colors cursor-pointer shadow-sm">
          <Plus className="w-4 h-4" />
          Log Activity
        </button>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Stat cards — top row */}
        <div className="col-span-3 bento-card p-5">
          <p className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase mb-3">Total</p>
          <p className="text-4xl font-bold text-stone-900 tracking-tight">20</p>
          <div className="flex items-center gap-1 mt-1.5">
            <ArrowUpRight className="w-3 h-3 text-emerald-600" />
            <span className="text-[11px] font-semibold text-emerald-600">+12%</span>
          </div>
        </div>

        <div className="col-span-3 bento-card p-5">
          <p className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase mb-3">This Week</p>
          <p className="text-4xl font-bold text-stone-900 tracking-tight">7</p>
          <p className="text-[11px] text-stone-400 mt-1.5">390 min total</p>
        </div>

        <div className="col-span-3 bento-card p-5">
          <p className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase mb-3">Avg Duration</p>
          <p className="text-4xl font-bold text-stone-900 tracking-tight">56<span className="text-lg font-normal text-stone-400">m</span></p>
          <p className="text-[11px] text-stone-400 mt-1.5">Per session</p>
        </div>

        <div className="col-span-3 bento-card p-5">
          <p className="text-[10px] text-stone-400 font-semibold tracking-widest uppercase mb-3">Top Activity</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
              <Footprints className="w-4 h-4" />
            </div>
            <div>
              <p className="text-lg font-bold text-stone-900">Jogging</p>
              <p className="text-[11px] text-stone-400">6 sessions</p>
            </div>
          </div>
        </div>

        {/* Weekly chart — large bento */}
        <div className="col-span-8 bento-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-stone-800">Weekly Activity</h2>
              <p className="text-[11px] text-stone-400">Minutes per day</p>
            </div>
            <button className="text-[11px] text-stone-400 flex items-center gap-1 cursor-pointer hover:text-stone-600 transition-colors">
              This week <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barCategoryGap="20%">
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#a89888', fontSize: 11, fontFamily: 'Space Grotesk' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#c8b8a8', fontSize: 10, fontFamily: 'Space Grotesk' }} width={28} />
                <Tooltip content={<BarTooltip />} cursor={{ fill: 'rgba(180,83,9,0.03)' }} />
                <Bar dataKey="minutes" fill="#b45309" radius={[8, 8, 4, 4]} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution donut — Nested */}
        <div className="col-span-4 bento-card p-5">
          <h2 className="text-sm font-bold text-stone-800 mb-1">Distribution</h2>
          <p className="text-[11px] text-stone-400 mb-2">Inner: active vs off &middot; Outer: by type</p>
          <div className="h-[170px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                {/* Inner ring — Active vs Inactive */}
                <Pie data={activeVsInactive} cx="50%" cy="50%" innerRadius={22} outerRadius={38} paddingAngle={2} dataKey="value" stroke="none">
                  {activeVsInactive.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.7} />
                  ))}
                </Pie>
                {/* Outer ring — Activity types */}
                <Pie data={activityDistribution} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={2} dataKey="value" stroke="none">
                  {activityDistribution.map((_, i) => (
                    <Cell key={i} fill={piePalette[i % piePalette.length]} />
                  ))}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-base font-bold text-stone-800">30d</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-2 mb-1.5">
            {activeVsInactive.map((d) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-[10px] text-stone-500">{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            {activityDistribution.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: piePalette[i % piePalette.length] }} />
                <span className="text-[10px] text-stone-500 truncate">{d.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly trend */}
        <div className="col-span-7 bento-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-stone-800">Monthly Trend</h2>
              <p className="text-[11px] text-stone-400">Weekly totals</p>
            </div>
          </div>
          <div className="h-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#b45309" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#b45309" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#a89888', fontSize: 11, fontFamily: 'Space Grotesk' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#c8b8a8', fontSize: 10, fontFamily: 'Space Grotesk' }} width={30} />
                <Tooltip content={<AreaTooltip />} />
                <Area type="monotone" dataKey="minutes" stroke="#b45309" strokeWidth={2.5} fill="url(#areaGrad2)" dot={{ r: 4, fill: '#b45309', stroke: '#faf6f1', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category bars */}
        <div className="col-span-5 bento-card p-5">
          <h2 className="text-sm font-bold text-stone-800 mb-1">Categories</h2>
          <p className="text-[11px] text-stone-400 mb-5">By type</p>
          <div className="space-y-3.5">
            {categoryDistribution.map((cat) => {
              const pct = Math.round((cat.value / totalCat) * 100)
              const color = catPalette[cat.name] || '#b45309'
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-stone-700">{cat.name}</span>
                    <span className="text-[11px] text-stone-400">{pct}%</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-stone-100 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent activities compact */}
        <div className="col-span-12 bento-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-stone-800">Recent Activities</h2>
            <button className="text-[11px] text-amber-700 font-semibold cursor-pointer hover:text-amber-900 transition-colors" onClick={() => {}}>
              View all
            </button>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {activities.slice(0, 5).map((a) => (
              <div key={a.id} className="rounded-xl border border-stone-200/80 p-4 hover:border-amber-300 transition-all cursor-pointer group">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${activityColors[a.name] || '#b45309'}15`, color: activityColors[a.name] || '#b45309' }}>
                    {activityIcons[a.name]}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: a.intensity === 'high' ? '#fef2f2' : a.intensity === 'medium' ? '#fffbeb' : '#f0fdf4',
                      color: a.intensity === 'high' ? '#b91c1c' : a.intensity === 'medium' ? '#b45309' : '#15803d',
                    }}>
                    {intensityLabel[a.intensity]}
                  </span>
                </div>
                <p className="text-sm font-bold text-stone-800 mb-0.5">{a.name}</p>
                <p className="text-[11px] text-stone-400">{a.date}</p>
                <div className="flex items-center gap-1 mt-2 text-stone-400">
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

  // Group by date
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
          <p className="text-stone-400 text-xs font-semibold tracking-widest uppercase mb-1.5">Activity Log</p>
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">History</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activities..."
              className="pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-700 placeholder:text-stone-300 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 w-[240px] transition-all"
              style={{ fontFamily: 'Space Grotesk' }}
            />
          </div>
          <button className="flex items-center gap-2 bg-amber-700 text-amber-50 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-amber-800 transition-colors cursor-pointer shadow-sm">
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-stone-900">{activities.length}</p>
            <p className="text-[10px] text-stone-400 tracking-widest uppercase font-semibold">All Time</p>
          </div>
        </div>
        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-stone-900">1,127</p>
            <p className="text-[10px] text-stone-400 tracking-widest uppercase font-semibold">Total Min</p>
          </div>
        </div>
        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center text-violet-700">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-stone-900">6</p>
            <p className="text-[10px] text-stone-400 tracking-widest uppercase font-semibold">Activities</p>
          </div>
        </div>
        <div className="bento-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-700">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xl font-bold text-stone-900">56m</p>
            <p className="text-[10px] text-stone-400 tracking-widest uppercase font-semibold">Avg Length</p>
          </div>
        </div>
      </div>

      {/* Activity list */}
      <div className="bento-card overflow-hidden">
        {Object.entries(grouped).map(([month, acts]) => (
          <div key={month}>
            <div className="px-5 py-3 bg-stone-50/80 border-b border-stone-100">
              <p className="text-xs font-bold text-stone-500 tracking-widest uppercase">
                {new Date(month + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
            </div>
            {acts.map((a, i) => (
              <div key={a.id} className={`activity-row flex items-center gap-4 px-5 py-3.5 ${i < acts.length - 1 ? 'border-b border-stone-100/60' : ''}`}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${activityColors[a.name] || '#b45309'}12`, color: activityColors[a.name] || '#b45309' }}>
                  {activityIcons[a.name]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-stone-800">{a.name}</p>
                  {a.description && <p className="text-[11px] text-stone-400 truncate">{a.description}</p>}
                </div>
                <span className="text-[11px] text-stone-400 font-medium w-20">{a.date.substring(5)}</span>
                <span className="text-[11px] text-stone-500 font-semibold w-14 text-right">{a.duration}m</span>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full w-20 text-center"
                  style={{
                    backgroundColor: a.intensity === 'high' ? '#fef2f2' : a.intensity === 'medium' ? '#fffbeb' : '#f0fdf4',
                    color: a.intensity === 'high' ? '#b91c1c' : a.intensity === 'medium' ? '#b45309' : '#15803d',
                  }}>
                  {intensityLabel[a.intensity]}
                </span>
                <button className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-300 hover:text-stone-500 transition-colors cursor-pointer">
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
