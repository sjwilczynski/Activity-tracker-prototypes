import { useState, useEffect } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area,
} from 'recharts'
import {
  Terminal, Database, Radio, Zap, ChevronRight,
  Waves, Footprints, Bike, Mountain, Dribbble, Sun,
  Activity, Clock, Shield, Wifi, AlertTriangle,
} from 'lucide-react'
import {
  activities, weeklyData, monthlyTrend, activityDistribution,
  categoryDistribution, streakData, hourlyActivity,
  activeVsInactive,
} from '../../data/mockData'

const activityIcons: Record<string, React.ReactNode> = {
  Jogging: <Footprints className="w-3.5 h-3.5" />,
  Swimming: <Waves className="w-3.5 h-3.5" />,
  Cycling: <Bike className="w-3.5 h-3.5" />,
  Football: <Dribbble className="w-3.5 h-3.5" />,
  Yoga: <Sun className="w-3.5 h-3.5" />,
  Hiking: <Mountain className="w-3.5 h-3.5" />,
}

const neonPalette = ['#00ffaa', '#00d4ff', '#ff00aa', '#ffaa00', '#aa00ff', '#ff3366']

function CyberTooltip({ active, payload, label, unit = '' }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="border border-cyan-500/30 bg-[#0a0f14]/95 px-3 py-2 font-mono text-xs backdrop-blur-sm"
      style={{ boxShadow: '0 0 15px rgba(0,212,255,0.15)' }}>
      <p className="text-cyan-500/60 text-[10px]">{label}</p>
      <p className="text-cyan-300 font-bold">{payload[0].value}{unit}</p>
    </div>
  )
}

function CyberPieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="border border-cyan-500/30 bg-[#0a0f14]/95 px-3 py-2 font-mono text-xs backdrop-blur-sm"
      style={{ boxShadow: '0 0 15px rgba(0,212,255,0.15)' }}>
      <p className="text-cyan-500/60 text-[10px]">{payload[0].name}</p>
      <p className="text-cyan-300 font-bold">{payload[0].value} entries</p>
    </div>
  )
}

function useTypingText(text: string, speed: number = 50) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    let i = 0
    setDisplayed('')
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.substring(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed])
  return displayed
}

function useCurrentTime() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [])
  return time
}

export default function Design3() {
  const [tab, setTab] = useState<'command' | 'datastream'>('command')
  const now = useCurrentTime()

  const navItems = [
    { id: 'command' as const, icon: Terminal, label: 'CMD_CENTER' },
    { id: 'datastream' as const, icon: Database, label: 'DATA_STREAM' },
  ]

  return (
    <div className="min-h-screen font-mono relative overflow-hidden" style={{ background: '#080c10', fontFamily: 'JetBrains Mono, monospace' }}>
      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes flicker {
          0%, 97%, 100% { opacity: 1; }
          98% { opacity: 0.85; }
          99% { opacity: 0.95; }
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 5px rgba(0,212,255,0.2); }
          50% { box-shadow: 0 0 20px rgba(0,212,255,0.4); }
        }
        @keyframes data-flow {
          0% { background-position: 0% 0%; }
          100% { background-position: 0% 100%; }
        }
        .scanline-overlay {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 4px;
          background: linear-gradient(180deg, transparent, rgba(0,212,255,0.03), transparent);
          animation: scanline 4s linear infinite;
          pointer-events: none;
          z-index: 100;
        }
        .crt-lines {
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.08) 2px,
            rgba(0,0,0,0.08) 4px
          );
          pointer-events: none;
          z-index: 99;
        }
        .cyber-panel {
          background: rgba(0,20,30,0.6);
          border: 1px solid rgba(0,212,255,0.12);
          backdrop-filter: blur(8px);
          position: relative;
        }
        .cyber-panel::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent);
        }
        .cyber-panel:hover {
          border-color: rgba(0,212,255,0.25);
        }
        .neon-text {
          text-shadow: 0 0 10px rgba(0,212,255,0.5);
        }
        .neon-green {
          text-shadow: 0 0 10px rgba(0,255,170,0.5);
        }
        .neon-pink {
          text-shadow: 0 0 10px rgba(255,0,170,0.5);
        }
        .tab-cyber-active {
          background: rgba(0,212,255,0.08);
          border-color: rgba(0,212,255,0.4);
          box-shadow: 0 0 15px rgba(0,212,255,0.1), inset 0 0 15px rgba(0,212,255,0.03);
        }
        .cursor-blink::after {
          content: '_';
          animation: blink 1s step-end infinite;
        }
        .grid-bg {
          background-image:
            linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .data-entry {
          border-left: 2px solid transparent;
          transition: all 0.15s ease;
        }
        .data-entry:hover {
          border-left-color: #00d4ff;
          background: rgba(0,212,255,0.03);
        }
      `}</style>

      <div className="scanline-overlay" />
      <div className="crt-lines" />

      {/* Grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      {/* Corner decorations */}
      <div className="fixed top-4 left-4 w-8 h-8 border-t border-l border-cyan-500/20 pointer-events-none z-50" />
      <div className="fixed top-4 right-4 w-8 h-8 border-t border-r border-cyan-500/20 pointer-events-none z-50" />
      <div className="fixed bottom-4 left-4 w-8 h-8 border-b border-l border-cyan-500/20 pointer-events-none z-50" />
      <div className="fixed bottom-4 right-4 w-8 h-8 border-b border-r border-cyan-500/20 pointer-events-none z-50" />

      <div className="relative z-10 flex flex-col min-h-screen" style={{ animation: 'flicker 8s ease-in-out infinite' }}>
        {/* Top bar */}
        <header className="h-10 border-b border-cyan-500/10 flex items-center px-4 gap-6 flex-shrink-0 bg-[#080c10]/80 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400" style={{ animation: 'pulse-glow 2s ease-in-out infinite' }} />
            <span className="text-[10px] text-cyan-500/80 tracking-[0.2em] uppercase font-bold neon-text">PULSE</span>
            <span className="text-[10px] text-cyan-500/30">v3.2.1</span>
          </div>

          <div className="flex items-center gap-1 ml-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1 border text-[10px] tracking-wider uppercase transition-all cursor-pointer ${
                  tab === item.id
                    ? 'tab-cyber-active border-cyan-500/40 text-cyan-300'
                    : 'border-transparent text-cyan-500/30 hover:text-cyan-500/60 hover:border-cyan-500/15'
                }`}
              >
                <item.icon className="w-3 h-3" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-500/30">
              <Shield className="w-3 h-3" />
              <span>SECURE</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-green-400/60">
              <Wifi className="w-3 h-3" />
              <span>ONLINE</span>
            </div>
            <span className="text-[10px] text-cyan-500/40 tabular-nums">
              {now.toLocaleTimeString('en-US', { hour12: false })}
            </span>
            <div className="w-6 h-6 border border-cyan-500/20 flex items-center justify-center text-[8px] text-cyan-400 font-bold">
              SW
            </div>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1 p-4 overflow-y-auto max-h-[calc(100vh-40px)]">
          {tab === 'command' ? <CommandCenter /> : <DataStream />}
        </main>
      </div>
    </div>
  )
}

function CommandCenter() {
  const greeting = useTypingText('> SYSTEM ACTIVE // OPERATOR: STANISLAW // STATUS: NOMINAL', 30)
  const totalMin = weeklyData.reduce((s, d) => s + d.minutes, 0)

  return (
    <div className="max-w-[1200px] mx-auto space-y-4">
      {/* Terminal greeting */}
      <div className="cyber-panel p-3">
        <p className="text-[11px] text-cyan-400/80 neon-text cursor-blink">{greeting}</p>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'TOTAL_ENTRIES', value: '020', sub: 'ALL TIME', icon: Database, color: 'cyan' },
          { label: 'STREAK_DAYS', value: '007', sub: `BEST: ${streakData.longest}`, icon: Zap, color: 'green' },
          { label: 'WEEK_MINUTES', value: String(totalMin).padStart(3, '0'), sub: '7 SESSIONS', icon: Clock, color: 'yellow' },
          { label: 'TOP_ACTIVITY', value: 'JOG', sub: '6 ENTRIES', icon: Footprints, color: 'pink' },
        ].map((stat) => {
          const colorMap: Record<string, { text: string, border: string, glow: string }> = {
            cyan: { text: 'text-cyan-400', border: 'border-cyan-500/20', glow: 'neon-text' },
            green: { text: 'text-green-400', border: 'border-green-500/20', glow: 'neon-green' },
            yellow: { text: 'text-amber-400', border: 'border-amber-500/20', glow: '' },
            pink: { text: 'text-pink-400', border: 'border-pink-500/20', glow: 'neon-pink' },
          }
          const c = colorMap[stat.color]
          return (
            <div key={stat.label} className={`cyber-panel p-4 ${c.border}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[9px] text-cyan-500/40 tracking-[0.15em]">{stat.label}</span>
                <stat.icon className={`w-3.5 h-3.5 ${c.text} opacity-60`} />
              </div>
              <p className={`text-3xl font-bold ${c.text} ${c.glow} tracking-wider`}>{stat.value}</p>
              <p className="text-[9px] text-cyan-500/25 tracking-widest mt-1">{stat.sub}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-5 gap-3">
        {/* Quick log */}
        <div className="col-span-5 cyber-panel p-3 flex items-center gap-3">
          <span className="text-[10px] text-cyan-500/40 tracking-wider">INPUT&gt;</span>
          <input
            type="text"
            placeholder="activity_name"
            className="bg-transparent border-b border-cyan-500/15 text-cyan-300 text-xs px-2 py-1 outline-none placeholder:text-cyan-500/20 flex-1 max-w-[180px] font-mono"
          />
          <input
            type="text"
            placeholder="duration_min"
            className="bg-transparent border-b border-cyan-500/15 text-cyan-300 text-xs px-2 py-1 outline-none placeholder:text-cyan-500/20 w-[100px] font-mono"
          />
          <select className="bg-transparent border-b border-cyan-500/15 text-cyan-300 text-xs px-2 py-1 outline-none appearance-none cursor-pointer font-mono"
            style={{ fontFamily: 'JetBrains Mono' }}>
            <option value="">intensity</option>
            <option value="low">LOW</option>
            <option value="medium">MED</option>
            <option value="high">HIGH</option>
          </select>
          <button className="ml-auto border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-[10px] tracking-widest uppercase px-4 py-1.5 hover:bg-cyan-500/20 transition-all cursor-pointer"
            style={{ boxShadow: '0 0 10px rgba(0,212,255,0.1)' }}>
            EXECUTE
          </button>
        </div>

        {/* Recent entries */}
        <div className="col-span-2 cyber-panel p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">RECENT_LOG</span>
            <Radio className="w-3 h-3 text-green-400/50" />
          </div>
          <div className="space-y-0.5">
            {activities.slice(0, 6).map((a) => {
              const intensityChar = a.intensity === 'high' ? '!!!' : a.intensity === 'medium' ? '!!' : '!'
              const intensityColor = a.intensity === 'high' ? 'text-pink-400' : a.intensity === 'medium' ? 'text-amber-400' : 'text-green-400'
              return (
                <div key={a.id} className="data-entry flex items-center gap-2 py-2 px-2 cursor-pointer group">
                  <div className="text-cyan-500/30 group-hover:text-cyan-400 transition-colors">
                    {activityIcons[a.name] || <Activity className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-[11px] text-cyan-300/70 flex-1 truncate">{a.name}</span>
                  <span className="text-[9px] text-cyan-500/25 tabular-nums">{a.date.substring(5)}</span>
                  <span className="text-[10px] text-cyan-400/50 tabular-nums w-8 text-right">{a.duration}m</span>
                  <span className={`text-[9px] font-bold ${intensityColor} w-6 text-right`}>{intensityChar}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Weekly chart */}
        <div className="col-span-3 cyber-panel p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">WEEK_ANALYSIS</span>
            <span className="text-[9px] text-cyan-500/25">MIN/DAY</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} barCategoryGap="20%">
                <defs>
                  <linearGradient id="cyberBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity={0.15} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'rgba(0,212,255,0.25)', fontSize: 9, fontFamily: 'JetBrains Mono' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(0,212,255,0.15)', fontSize: 9, fontFamily: 'JetBrains Mono' }} width={25} />
                <Tooltip content={<CyberTooltip unit="m" />} cursor={{ fill: 'rgba(0,212,255,0.03)' }} />
                <Bar dataKey="minutes" fill="url(#cyberBar)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataStream() {
  const totalActivities = activityDistribution.reduce((s, d) => s + d.value, 0)
  const totalCat = categoryDistribution.reduce((s, d) => s + d.value, 0)

  return (
    <div className="max-w-[1200px] mx-auto space-y-4">
      {/* Header */}
      <div className="cyber-panel p-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-cyan-500/40 tracking-[0.15em]">DATA_STREAM</span>
          <span className="text-[9px] text-cyan-500/20">//</span>
          <span className="text-[10px] text-cyan-400/60">ANALYSIS MODE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-cyan-500/25 tracking-wider">RANGE: 2026-01-19 → 2026-02-07</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {/* Distribution — Nested Donut */}
        <div className="col-span-2 cyber-panel p-4">
          <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">DISTRIBUTION_MAP</span>
          <p className="text-[8px] text-cyan-500/20 tracking-wider mt-0.5">INNER: ACTIVE/OFF // OUTER: TYPE</p>
          <div className="h-[200px] relative mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                {/* Inner ring — Active vs Inactive */}
                <Pie data={activeVsInactive} cx="50%" cy="50%" innerRadius={25} outerRadius={42} paddingAngle={2} dataKey="value" stroke="rgba(0,212,255,0.05)" strokeWidth={1}>
                  {activeVsInactive.map((entry, i) => (
                    <Cell key={i} fill={i === 0 ? '#00ffaa' : '#2a2a3a'} fillOpacity={0.7} />
                  ))}
                </Pie>
                {/* Outer ring — Activity types */}
                <Pie data={activityDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value" stroke="rgba(0,212,255,0.1)" strokeWidth={1}>
                  {activityDistribution.map((_, i) => (
                    <Cell key={i} fill={neonPalette[i % neonPalette.length]} fillOpacity={0.7} />
                  ))}
                </Pie>
                <Tooltip content={<CyberPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-lg font-bold text-cyan-300 neon-text">030</p>
                <p className="text-[7px] text-cyan-500/30 tracking-widest">DAYS</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-2 mb-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-sm" style={{ backgroundColor: '#00ffaa' }} />
              <span className="text-[9px] text-cyan-500/40">ACTIVE (20)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-sm" style={{ backgroundColor: '#2a2a3a' }} />
              <span className="text-[9px] text-cyan-500/40">OFF (10)</span>
            </div>
          </div>
          <div className="space-y-1">
            {activityDistribution.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-sm" style={{ backgroundColor: neonPalette[i % neonPalette.length] }} />
                <span className="text-[10px] text-cyan-500/40 flex-1">{d.name.toUpperCase()}</span>
                <span className="text-[10px] text-cyan-400/60 tabular-nums">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly trend */}
        <div className="col-span-3 cyber-panel p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">TREND_ANALYSIS</span>
            <span className="text-[9px] text-cyan-500/25">WEEKLY_AGGREGATE</span>
          </div>
          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <defs>
                  <linearGradient id="cyberArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ffaa" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#00ffaa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: 'rgba(0,212,255,0.25)', fontSize: 9, fontFamily: 'JetBrains Mono' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(0,212,255,0.15)', fontSize: 9, fontFamily: 'JetBrains Mono' }} width={30} />
                <Tooltip content={<CyberTooltip unit="m" />} />
                <Area type="monotone" dataKey="minutes" stroke="#00ffaa" strokeWidth={2} fill="url(#cyberArea)" dot={{ r: 3, fill: '#00ffaa', stroke: '#080c10', strokeWidth: 2 }} activeDot={{ r: 5, fill: '#00ffaa', stroke: '#080c10', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {/* Category bars */}
        <div className="col-span-2 cyber-panel p-4">
          <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase mb-4 block">CATEGORY_BREAKDOWN</span>
          <div className="space-y-3 mt-3">
            {categoryDistribution.map((cat, i) => {
              const pct = Math.round((cat.value / totalCat) * 100)
              const color = neonPalette[i % neonPalette.length]
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-cyan-400/50">{cat.name.toUpperCase()}</span>
                    <span className="text-[10px] text-cyan-500/30 tabular-nums">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-cyan-500/5 overflow-hidden">
                    <div
                      className="h-full transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: color, boxShadow: `0 0 6px ${color}40` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Peak hours */}
        <div className="col-span-3 cyber-panel p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">PEAK_HOURS</span>
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-amber-400/50" />
              <span className="text-[9px] text-amber-400/40">PEAK: 18:00</span>
            </div>
          </div>
          <div className="h-[130px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyActivity} barCategoryGap="10%">
                <defs>
                  <linearGradient id="cyberHourly" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff00aa" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="#ff00aa" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: 'rgba(0,212,255,0.2)', fontSize: 8, fontFamily: 'JetBrains Mono' }} interval={1} />
                <YAxis hide />
                <Tooltip content={<CyberTooltip />} cursor={{ fill: 'rgba(0,212,255,0.02)' }} />
                <Bar dataKey="count" fill="url(#cyberHourly)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity heatmap */}
      <div className="cyber-panel p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">INTENSITY_MATRIX</span>
          <div className="flex items-center gap-2">
            <span className="text-[8px] text-cyan-500/20 tracking-wider">NULL</span>
            {['rgba(0,255,170,0)', 'rgba(0,255,170,0.2)', 'rgba(0,255,170,0.5)', 'rgba(0,255,170,0.85)'].map((c, i) => (
              <div key={i} className="w-3 h-3" style={{ backgroundColor: c, border: i === 0 ? '1px solid rgba(0,212,255,0.1)' : 'none' }} />
            ))}
            <span className="text-[8px] text-cyan-500/20 tracking-wider">MAX</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
            <div key={d} className="text-center text-[8px] text-cyan-500/20 tracking-wider pb-1">{d}</div>
          ))}
          {Array.from({ length: 28 }, (_, i) => {
            const vals = [0, 0, 1, 1, 1, 2, 2, 2, 3, 3]
            const v = vals[(i * 7 + i * 3) % vals.length]
            const colors = ['rgba(0,255,170,0)', 'rgba(0,255,170,0.2)', 'rgba(0,255,170,0.5)', 'rgba(0,255,170,0.85)']
            return (
              <div
                key={i}
                className="aspect-square transition-all duration-200 hover:scale-110 cursor-pointer"
                style={{
                  backgroundColor: colors[v],
                  border: v === 0 ? '1px solid rgba(0,212,255,0.06)' : 'none',
                  boxShadow: v >= 2 ? `0 0 4px ${colors[v]}` : 'none',
                }}
              />
            )
          })}
        </div>
      </div>

      {/* Full data dump */}
      <div className="cyber-panel p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-cyan-500/50 tracking-[0.15em] uppercase">RAW_DATA_FEED</span>
          <span className="text-[9px] text-cyan-500/20 tabular-nums">{activities.length} RECORDS</span>
        </div>
        {/* Table header */}
        <div className="flex items-center gap-3 px-2 pb-2 border-b border-cyan-500/10 mb-1">
          <span className="text-[8px] text-cyan-500/30 tracking-wider w-8">#</span>
          <span className="text-[8px] text-cyan-500/30 tracking-wider flex-1">ACTIVITY</span>
          <span className="text-[8px] text-cyan-500/30 tracking-wider w-20">DATE</span>
          <span className="text-[8px] text-cyan-500/30 tracking-wider w-12 text-right">DUR</span>
          <span className="text-[8px] text-cyan-500/30 tracking-wider w-16 text-right">LEVEL</span>
        </div>
        <div className="max-h-[200px] overflow-y-auto">
          {activities.map((a, i) => {
            const levelColor = a.intensity === 'high' ? 'text-pink-400' : a.intensity === 'medium' ? 'text-amber-400' : 'text-green-400'
            return (
              <div key={a.id} className="data-entry flex items-center gap-3 px-2 py-1.5 cursor-pointer">
                <span className="text-[9px] text-cyan-500/20 tabular-nums w-8">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className="text-cyan-500/30">{activityIcons[a.name]}</span>
                  <span className="text-[11px] text-cyan-300/60 truncate">{a.name}</span>
                </div>
                <span className="text-[10px] text-cyan-500/30 tabular-nums w-20">{a.date.substring(5)}</span>
                <span className="text-[10px] text-cyan-400/50 tabular-nums w-12 text-right">{a.duration}m</span>
                <span className={`text-[9px] font-bold ${levelColor} w-16 text-right uppercase`}>{a.intensity}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
