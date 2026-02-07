import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8 font-[Sora]">
      <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
        Activity Tracker
      </h1>
      <p className="text-zinc-400 mb-16 text-lg">Five design explorations</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full">
        <Link
          to="/0"
          className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_60px_-12px_rgba(59,130,246,0.3)]"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-xl font-bold mb-6">0</div>
            <h2 className="text-2xl font-bold mb-2">Foundation</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">Foundation design from Figma with complete feature set and modern components</p>
          </div>
        </Link>

        <Link
          to="/1"
          className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:border-violet-500/50 transition-all duration-500 hover:shadow-[0_0_60px_-12px_rgba(139,92,246,0.3)]"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-xl font-bold mb-6">1</div>
            <h2 className="text-2xl font-bold mb-2">Cosmos</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">Dark cinematic dashboard with glassmorphism, aurora gradients, and floating orbs</p>
          </div>
        </Link>

        <Link
          to="/2"
          className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:border-amber-500/50 transition-all duration-500 hover:shadow-[0_0_60px_-12px_rgba(245,158,11,0.3)]"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-amber-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center text-xl font-bold mb-6">2</div>
            <h2 className="text-2xl font-bold mb-2">Terrain</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">Bento grid layout with warm earth tones, organic shapes, and textured surfaces</p>
          </div>
        </Link>

        <Link
          to="/3"
          className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_0_60px_-12px_rgba(6,182,212,0.3)]"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-700 flex items-center justify-center text-xl font-bold mb-6">3</div>
            <h2 className="text-2xl font-bold mb-2">Pulse</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">Neon cyberpunk terminal aesthetic with scan-lines, glitch effects, and data streams</p>
          </div>
        </Link>

        <Link
          to="/4"
          className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm hover:border-pink-400/50 transition-all duration-500 hover:shadow-[0_0_60px_-12px_rgba(236,72,153,0.3)]"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center text-xl font-bold mb-6">4</div>
            <h2 className="text-2xl font-bold mb-2">Bloom</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">Spring-inspired bento layout with cherry blossom pinks, fresh greens, and soft pastels</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
