import { useState } from "react"
import { Shield, Settings, Zap, AlignLeft, Bot, Activity } from "lucide-react"
import "~style.css"

function IndexPopup() {
  const [mode, setMode] = useState("web")
  const [strategy, setStrategy] = useState("single")
  const [detectorScore, setDetectorScore] = useState<number | null>(null)

  return (
    <div className="w-[360px] bg-[#0a0a0a] text-neutral-100 font-sans antialiased selection:bg-neutral-800 selection:text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 border-b border-neutral-800/60 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-2.5">
          <div className="bg-white p-1.5 rounded-md shadow-sm">
            <Bot className="w-4 h-4 text-black stroke-[2.5]" />
          </div>
          <h1 className="text-[15px] font-semibold tracking-tight text-white">Humanizer</h1>
        </div>
        <button className="text-neutral-500 hover:text-white hover:bg-neutral-800/50 p-1.5 rounded-md transition-all">
          <Settings className="w-4 h-4" />
        </button>
      </header>

      <main className="p-5 space-y-6">
        {/* Engine Mode */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Engine
            </label>
          </div>
          <div className="flex p-1 bg-neutral-900 border border-neutral-800/60 rounded-lg">
            <button
              onClick={() => setMode("web")}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                mode === "web"
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
              }`}>
              Web LLM
            </button>
            <button
              onClick={() => setMode("native")}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                mode === "native"
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
              }`}>
              Native API
            </button>
          </div>
          <p className="text-[11px] text-neutral-500 leading-relaxed px-1">
            {mode === "web" 
              ? "Uses the current browser tab to rewrite text (Free). Select text and click the injected button."
              : "Uses the custom backend API with the adversarial evaluation loop."}
          </p>
        </section>

        {/* 10k Strategy */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlignLeft className="w-3.5 h-3.5" /> Strategy
            </label>
          </div>
          <div className="flex p-1 bg-neutral-900 border border-neutral-800/60 rounded-lg">
            <button
              onClick={() => setStrategy("single")}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                strategy === "single"
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
              }`}>
              Single
            </button>
            <button
              onClick={() => setStrategy("chunked")}
              className={`flex-1 py-1.5 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                strategy === "chunked"
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/50"
              }`}>
              Chunked
            </button>
          </div>
        </section>

        {/* Detector Output */}
        <section className="pt-2 border-t border-neutral-800/60">
          <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-4 flex flex-col items-center justify-center space-y-1 relative overflow-hidden group">
            {/* Subtle gradient glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="flex items-center gap-2 text-neutral-500 mb-1 z-10">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-medium uppercase tracking-widest">Detector</span>
            </div>
            
            <div className="flex items-baseline gap-1 z-10">
              <span className="text-4xl font-light tracking-tighter text-white">
                {detectorScore !== null ? detectorScore : "--"}
              </span>
              <span className="text-sm font-medium text-neutral-400">%</span>
            </div>
            
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest mt-2 z-10">
              Human Likelihood
            </span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-5 py-3 bg-[#0a0a0a] border-t border-neutral-800/60 flex justify-between items-center text-[10px] text-neutral-600 font-medium">
        <span>v1.0.0</span>
        <span className="flex items-center gap-1">
          <Shield className="w-3 h-3" /> Secure Engine
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
