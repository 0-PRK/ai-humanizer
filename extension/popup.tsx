import { useState, useEffect } from "react"
import { Shield, Settings, Zap, Leaf, Sprout, Activity, Wand2, Copy, Check } from "lucide-react"
import { HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"
import "~style.css"

const storage = new Storage()

function IndexPopup() {
  const [mode, setMode] = useState("web")
  const [strategy, setStrategy] = useState("single")
  const [detectorScore, setDetectorScore] = useState<number | null>(null)
  const [view, setView] = useState("main") // "main" or "prompter"
  const [copied, setCopied] = useState(false)

  // Persistent Settings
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
    <div className="w-[380px] min-h-[500px] bg-[#faf9f6] text-[#2d4a2b] font-sans antialiased flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-[#7d8471]/20 bg-[#faf9f6]/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView("main")}>
          <div className="bg-[#2d4a2b] p-2 rounded-xl shadow-lg shadow-[#2d4a2b]/10">
            <Leaf className="w-5 h-5 text-[#faf9f6]" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>
            Humanizer
          </h1>
        </div>
        <div className="flex items-center gap-2">
            <button 
                onClick={() => setView(view === "prompter" ? "main" : "prompter")}
                className={`p-2 rounded-full transition-all ${view === "prompter" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`}
                title="Prompt Writer"
            >
                <Wand2 className="w-5 h-5" />
            </button>
            <button className="text-[#7d8471] hover:text-[#2d4a2b] hover:bg-[#a4ac86]/10 p-2 rounded-full transition-all">
                <Settings className="w-5 h-5" />
            </button>
        </div>
      </header>

      <main className="flex-1 p-6 overflow-y-auto">
        {view === "main" ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Mode Section */}
            <section className="space-y-4">
              <label className="text-[11px] font-bold text-[#7d8471] uppercase tracking-[0.2em] flex items-center gap-2">
                <Sprout className="w-4 h-4" /> Mode of Growth
              </label>
              <div className="flex p-1.5 bg-[#f0eee9] rounded-2xl shadow-inner">
                {["web", "native"].map((m) => (
                  <button
                    key={m}
                    onClick={() => handleModeChange(m)}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold capitalize transition-all duration-300 ${
                      mode === m
                        ? "bg-[#2d4a2b] text-[#faf9f6] shadow-md"
                        : "text-[#7d8471] hover:text-[#2d4a2b]"
                    }`}>
                    {m === "web" ? "Web (Free)" : "Native API"}
                  </button>
                ))}
              </div>
            </section>

            {/* Strategy Section */}
            <section className="space-y-4">
              <label className="text-[11px] font-bold text-[#7d8471] uppercase tracking-[0.2em] flex items-center gap-2">
                <Shield className="w-4 h-4" /> Architecture
              </label>
              <div className="flex p-1.5 bg-[#f0eee9] rounded-2xl shadow-inner">
                {["single", "chunked"].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStrategyChange(s)}
                    className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold capitalize transition-all duration-300 ${
                      strategy === s
                        ? "bg-[#7d8471] text-[#faf9f6] shadow-md"
                        : "text-[#7d8471] hover:text-[#2d4a2b]"
                    }`}>
                    {s === "single" ? "Full Canopy" : "Sections"}
                  </button>
                ))}
              </div>
            </section>

            {/* Detector Section */}
            <section className="pt-4">
              <div className="bg-[#2d4a2b]/5 border-2 border-[#a4ac86]/30 rounded-[2.5rem] p-8 flex flex-col items-center justify-center space-y-3 relative overflow-hidden group shadow-sm transition-all hover:shadow-xl hover:shadow-[#a4ac86]/10">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/fiber.png')] opacity-10 pointer-events-none" />
                <div className="flex items-center gap-2 text-[#7d8471] z-10">
                  <Activity className="w-5 h-5 animate-pulse" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.15em]">Organic Vitality</span>
                </div>
                <div className="flex items-baseline gap-1 z-10">
                  <span className="text-6xl font-black tracking-tighter text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>
                    {detectorScore !== null ? detectorScore : "--"}
                  </span>
                  <span className="text-xl font-bold text-[#a4ac86]">%</span>
                </div>
                <div className="w-32 h-1.5 bg-[#a4ac86]/20 rounded-full mt-2 overflow-hidden z-10">
                    <div 
                        className="h-full bg-[#2d4a2b] transition-all duration-1000 ease-out" 
                        style={{ width: `${detectorScore || 0}%` }}
                    />
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="bg-[#f0eee9] p-5 rounded-[2rem] border border-[#a4ac86]/20 relative">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-[#7d8471]">High-Level Prompt Writer</h3>
                    <button 
                        onClick={copyPrompt}
                        className="p-2 hover:bg-[#a4ac86]/20 rounded-full transition-colors"
                    >
                        {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                </div>
                <div className="bg-white/50 p-4 rounded-xl text-[13px] leading-relaxed font-mono max-h-[300px] overflow-y-auto border border-white">
                    {HUMANIZER_PROMPT}
                </div>
                <p className="text-[11px] text-[#7d8471] mt-4 italic">
                    Paste this into any LLM to transform its writing style into an undetectable human narrative.
                </p>
            </div>
            <button 
                onClick={() => setView("main")}
                className="w-full py-4 bg-[#2d4a2b] text-[#faf9f6] rounded-2xl font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
                Return to Habitat
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 bg-[#f0eee9] flex justify-between items-center text-[10px] text-[#7d8471] font-bold uppercase tracking-widest border-t border-[#a4ac86]/10">
        <span>Cycle 1.0.1</span>
        <span className="flex items-center gap-1.5 text-[#2d4a2b]">
          <Shield className="w-3.5 h-3.5" /> Rooted Security
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
