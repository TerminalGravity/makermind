'use client'

interface LandingProps {
  onStart: () => void
  onDemo: () => void
  onHouseScan: () => void
}

export default function Landing({ onStart, onDemo, onHouseScan }: LandingProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Logo */}
        <div className="w-20 h-20 mb-6 bg-gradient-to-br from-maker-400 to-maker-600 rounded-2xl 
                        flex items-center justify-center shadow-lg shadow-maker-500/20">
          <svg width="48" height="48" viewBox="0 0 80 80" fill="none">
            <path d="M20 55V25L40 15L60 25V55L40 65L20 55Z" stroke="white" strokeWidth="3" fill="none"/>
            <circle cx="40" cy="40" r="8" fill="white"/>
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white to-gray-400 
                       bg-clip-text text-transparent">
          MakerMind
        </h1>
        
        {/* Tagline */}
        <p className="text-gray-400 text-lg mb-8 max-w-xs">
          Scan your space. Design what fits. Print it.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <button
            onClick={onHouseScan}
            className="w-full px-8 py-4 bg-maker-500 hover:bg-maker-400 rounded-2xl font-semibold
                       text-lg transition-all shadow-lg shadow-maker-500/30 
                       hover:shadow-maker-400/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            🏠 Scan My House
          </button>

          <button
            onClick={onStart}
            className="w-full px-8 py-3 bg-gray-800 hover:bg-gray-700 rounded-2xl font-medium
                       text-gray-300 transition-all border border-gray-700 hover:border-gray-600"
          >
            Quick Design (Single Area)
          </button>
          
          <button
            onClick={onDemo}
            className="w-full px-8 py-3 bg-transparent hover:bg-gray-800/50 rounded-2xl font-medium
                       text-gray-400 hover:text-gray-300 transition-all
                       flex items-center justify-center gap-2"
          >
            <span className="text-amber-400">▶</span>
            Try Interactive Demo
          </button>
        </div>

        {/* Subtext */}
        <p className="text-gray-500 text-sm mt-4">
          No account needed • Works on any phone
        </p>
      </div>

      {/* Features */}
      <div className="px-6 pb-8">
        <div className="grid grid-cols-3 gap-3">
          <FeatureCard
            icon="📐"
            title="Precise"
            desc="±0.1mm accuracy"
          />
          <FeatureCard
            icon="🖨️"
            title="Bambu Lab"
            desc="Native 3MF"
          />
          <FeatureCard
            icon="⚡"
            title="Fast"
            desc="60 sec designs"
          />
        </div>
      </div>

      {/* Trust */}
      <div className="px-6 pb-8 text-center">
        <p className="text-xs text-gray-600">
          Powered by Gemini 3.1 Pro • Optimized for Bambu Lab printers
        </p>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-gray-800/50 rounded-xl p-4 text-center">
      <div className="text-2xl mb-1">{icon}</div>
      <div className="font-medium text-sm">{title}</div>
      <div className="text-xs text-gray-500">{desc}</div>
    </div>
  )
}
