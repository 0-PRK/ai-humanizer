import { useState, useEffect } from "react"
import { Shield, Settings, Zap, Leaf, Sprout, Activity, Wand2, Copy, Check, ChevronRight } from "lucide-react"
import { HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"
import "~style.css"

const storage = new Storage()

function IndexPopup() {
  const [mode, setMode] = useState("web")
  const [strategy, setStrategy] = useState("single")
  const [detectorScore, setDetectorScore] = useState<number | null>(null)
  const [view, setView] = useState("main") 
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    storage.get("mode").then((v) => v && setMode(v))
    storage.get("strategy").then((v) => v && setStrategy(v))
  }, [])

  const handleModeChange = (newMode: string) => {
    setMode(newMode)
    storage.set("mode", newMode)
  }

  const handleStrategyChange = (newStrategy: string) => {
    setStrategy(newStrategy)
    storage.set("strategy", newStrategy)
  }

  const copyPrompt = () => {
    navigator.clipboard.writeText(HUMANIZER_PROMPT)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-[380px] min-h-[520px] bg-[#faf9f6] text-[#2d4a2b] font-sans antialiased overflow-hidden flex flex-col shadow-2xl border border-[#a4ac86]/20 relative">
      {/* Decorative Background blur */}
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#a4ac86]/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#2d4a2b]/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <header className="relative flex items-center justify-between px-8 py-6 bg-white/30 backdrop-blur-xl border-b border-[#a4ac86]/20 z-20">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView("main")}>
          <div className="bg-[#2d4a2b] p-2 rounded-xl shadow-lg shadow-[#2d4a2b]/20 group-hover:rotate-6 transition-all duration-300">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#2d4a2b] uppercase" style={{ fontFamily: 'serif' }}>
              Humanizer
            </h1>
            <div className="flex items-center gap-1">
                <div className="w-1 h-1 bg-[#a4ac86] rounded-full" />
                <span className="text-[9px] font-bold text-[#7d8471] uppercase tracking-[0.2em]">Forest Canopy</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
            <button 
                onClick={() => setView(view === "prompter" ? "main" : "prompter")}
                className={`p-2 rounded-lg transition-all duration-300 ${view === "prompter" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/20"}`}
            >
                <Wand2 className="w-4.5 h-4.5" />
            </button>
            <button className="text-[#7d8471] hover:text-[#2d4a2b] hover:bg-[#a4ac86]/20 p-2 rounded-lg transition-all">
                <Settings className="w-4.5 h-4.5" />
            </button>
        </div>
      </header>

      <main className="relative flex-1 p-8 overflow-y-auto z-10 scrollbar-hide">
        {view === "main" ? (
          <div className="space-y-8">
            {/* Mode Section */}
            <section className="space-y-4">
              <label className="text-[10px] font-black text-[#7d8471] uppercase tracking-[0.3em] px-1 flex items-center gap-2">
                <Sprout className="w-3.5 h-3.5" /> Habitat
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#f0eee9] rounded-2xl">
                {["web", "native"].map((m) => (
                  <button
                    key={m}
                    onClick={() => handleModeChange(m)}
                    className={`py-3 rounded-xl text-[12px] font-bold transition-all duration-300 ${
                      mode === m
                        ? "bg-[#2d4a2b] text-white shadow-lg"
                        : "text-[#7d8471] hover:text-[#2d4a2b] hover:bg-white/50"
                    }`}>
                    {m === "web" ? "Local Web" : "Native API"}
                  </button>
                ))}
              </div>
            </section>

            {/* Architecture Section */}
            <section className="space-y-4">
              <label className="text-[10px] font-black text-[#7d8471] uppercase tracking-[0.3em] px-1 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" /> Architecture
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#f0eee9] rounded-2xl">
                {["single", "chunked"].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStrategyChange(s)}
                    className={`py-3 rounded-xl text-[12px] font-bold transition-all duration-300 ${
                      strategy === s
                        ? "bg-[#7d8471] text-white shadow-lg"
                        : "text-[#7d8471] hover:text-[#2d4a2b] hover:bg-white/50"
                    }`}>
                    {s === "single" ? "Full Canopy" : "Root System"}
                  </button>
                ))}
              </div>
            </section>

            {/* Vitality Score */}
            <section className="pt-2">
              <div className="bg-white/40 border border-[#a4ac86]/30 rounded-[2.5rem] p-8 flex flex-col items-center justify-center space-y-3 shadow-inner relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#a4ac86]/5 to-transparent pointer-events-none" />
                <div className="flex items-center gap-2 text-[#7d8471]">
                  <Activity className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Vitality Index</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-6xl font-black tracking-tighter text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>
                    {detectorScore !== null ? detectorScore : "--"}
                  </span>
                  <span className="text-lg font-bold text-[#a4ac86]">%</span>
                </div>
                <div className="w-32 h-1.5 bg-[#a4ac86]/20 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-[#2d4a2b] transition-all duration-1000" 
                        style={{ width: `${detectorScore || 0}%` }}
                    />
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white/50 border border-white p-6 rounded-[2rem] shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#2d4a2b]">Adversarial Seed</h3>
                    <button 
                        onClick={copyPrompt}
                        className={`p-2 rounded-xl transition-all ${copied ? "bg-green-100 text-green-700" : "bg-[#f0eee9] text-[#2d4a2b]"}`}
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </button>
                </div>
                <div className="bg-[#faf9f6]/80 p-5 rounded-xl text-[12px] leading-relaxed text-[#2d4a2b] font-medium max-h-[220px] overflow-y-auto border border-[#a4ac86]/10">
                    {HUMANIZER_PROMPT}
                </div>
            </div>
            <button 
                onClick={() => setView("main")}
                className="w-full py-4 bg-[#2d4a2b] text-white rounded-2xl font-bold text-[13px] shadow-lg flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            >
                Back to Canopy <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>

      <footer className="px-8 py-5 bg-[#f0eee9]/50 border-t border-[#a4ac86]/10 flex justify-between items-center text-[9px] text-[#7d8471] font-bold uppercase tracking-[0.2em]">
        <span>Ver 1.0.2</span>
        <span className="flex items-center gap-1.5 text-[#2d4a2b]">
          <Shield className="w-3 h-3" /> Secure Root
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
