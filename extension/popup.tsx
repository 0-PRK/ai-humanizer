import { useState } from "react"
import { Shield, Settings, Zap, Leaf, Sprout, Activity } from "lucide-react"
import "~style.css"

/**
 * AI Humanizer - Forest Canopy Theme
 * Colors:
 * - Primary Dark: #2d4a2b (Forest Green)
 * - Accent: #7d8471 (Sage)
 * - Light Accent: #a4ac86 (Olive)
 * - Background/Text: #faf9f6 (Ivory)
 */

function IndexPopup() {
  const [mode, setMode] = useState("web")
  const [strategy, setStrategy] = useState("single")
  const [detectorScore, setDetectorScore] = useState<number | null>(null)

  return (
    <div className="w-[360px] bg-[#faf9f6] text-[#2d4a2b] font-sans antialiased selection:bg-[#a4ac86] selection:text-[#2d4a2b]">
      {/* Header - Serif for premium feel */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-[#7d8471]/20 bg-[#faf9f6]/95 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#2d4a2b] p-2 rounded-xl shadow-lg shadow-[#2d4a2b]/10">
            <Leaf className="w-5 h-5 text-[#faf9f6]" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>
            Humanizer
          </h1>
        </div>
        <button className="text-[#7d8471] hover:text-[#2d4a2b] hover:bg-[#a4ac86]/10 p-2 rounded-full transition-all">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      <main className="p-6 space-y-8">
        {/* Processing Mode */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold text-[#7d8471] uppercase tracking-[0.2em] flex items-center gap-2">
              <Sprout className="w-4 h-4" /> Mode of Growth
            </label>
          </div>
          <div className="flex p-1.5 bg-[#f0eee9] rounded-2xl shadow-inner">
            <button
              onClick={() => setMode("web")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                mode === "web"
                  ? "bg-[#2d4a2b] text-[#faf9f6] shadow-md shadow-[#2d4a2b]/20"
                  : "text-[#7d8471] hover:text-[#2d4a2b]"
              }`}>
              Web (Free)
            </button>
            <button
              onClick={() => setMode("native")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                mode === "native"
                  ? "bg-[#2d4a2b] text-[#faf9f6] shadow-md shadow-[#2d4a2b]/20"
                  : "text-[#7d8471] hover:text-[#2d4a2b]"
              }`}>
              Native API
            </button>
          </div>
          <p className="text-[12px] text-[#7d8471] italic leading-relaxed px-1">
            {mode === "web" 
              ? "Nurture text within your active browser habitat."
              : "Root your text through our high-performance adversarial forest."}
          </p>
        </section>

        {/* Strategy Selection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold text-[#7d8471] uppercase tracking-[0.2em] flex items-center gap-2">
              <Leaf className="w-4 h-4" /> Architecture
            </label>
          </div>
          <div className="flex p-1.5 bg-[#f0eee9] rounded-2xl shadow-inner">
            <button
              onClick={() => setStrategy("single")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                strategy === "single"
                  ? "bg-[#7d8471] text-[#faf9f6] shadow-md shadow-[#7d8471]/20"
                  : "text-[#7d8471] hover:text-[#2d4a2b]"
              }`}>
              Full Canopy
            </button>
            <button
              onClick={() => setStrategy("chunked")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                strategy === "chunked"
                  ? "bg-[#7d8471] text-[#faf9f6] shadow-md shadow-[#7d8471]/20"
                  : "text-[#7d8471] hover:text-[#2d4a2b]"
              }`}>
              Sections
            </button>
          </div>
        </section>

        {/* Vital Signs (Detector) */}
        <section className="pt-2">
          <div className="bg-[#2d4a2b]/5 border-2 border-[#a4ac86]/30 rounded-[2rem] p-6 flex flex-col items-center justify-center space-y-2 relative overflow-hidden group shadow-sm transition-all hover:shadow-lg hover:shadow-[#a4ac86]/10">
            {/* Organic texture effect */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/fiber.png')] opacity-10 pointer-events-none" />
            
            <div className="flex items-center gap-2 text-[#7d8471] z-10">
              <Activity className="w-5 h-5" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em]">Organic Vitality</span>
            </div>
            
            <div className="flex items-baseline gap-1 z-10">
              <span className="text-5xl font-black tracking-tighter text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>
                {detectorScore !== null ? detectorScore : "--"}
              </span>
              <span className="text-lg font-bold text-[#a4ac86]">%</span>
            </div>
            
            <div className="w-24 h-1 bg-[#a4ac86]/20 rounded-full mt-2 overflow-hidden">
                <div 
                    className="h-full bg-[#2d4a2b] transition-all duration-1000 ease-out" 
                    style={{ width: `${detectorScore || 0}%` }}
                />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 bg-[#f0eee9] flex justify-between items-center text-[10px] text-[#7d8471] font-bold uppercase tracking-widest">
        <span>Cycle 1.0.0</span>
        <span className="flex items-center gap-1.5 text-[#2d4a2b]">
          <Shield className="w-3.5 h-3.5" /> Rooted Security
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
