import { useState } from "react"
import { Shield, Settings, Zap, Info, Wand2, Eye } from "lucide-react"
import "~style.css"

function IndexPopup() {
  const [mode, setMode] = useState("web")
  const [strategy, setStrategy] = useState("single")
  const [detectorScore, setDetectorScore] = useState<number | null>(null)

  return (
    <div className="w-[400px] p-4 bg-slate-900 text-slate-100 font-sans">
      <header className="flex items-center justify-between mb-6 border-b border-slate-700 pb-3">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Wand2 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">AI Humanizer</h1>
        </div>
        <button className="text-slate-400 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      <div className="space-y-6">
        {/* Main Controls */}
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="font-semibold">Processing Mode</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setMode("web")}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                mode === "web"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}>
              Web LLM (Free)
            </button>
            <button
              onClick={() => setMode("native")}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                mode === "native"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}>
              Native Backend
            </button>
          </div>
        </div>

        {/* 10k Strategy */}
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold">10k Word Strategy</span>
            </div>
            <Info className="w-3.5 h-3.5 text-slate-500 cursor-help" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setStrategy("single")}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                strategy === "single"
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}>
              Single Prompt
            </button>
            <button
              onClick={() => setStrategy("chunked")}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                strategy === "chunked"
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}>
              Chunked (Overlap)
            </button>
          </div>
        </div>

        {/* Detector Score Placeholder */}
        <div className="bg-indigo-900/20 p-4 rounded-xl border border-indigo-500/30">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-indigo-300">
              <Eye className="w-4 h-4" />
              <span className="text-sm font-medium uppercase tracking-wider">AI Detection</span>
            </div>
            <span className="text-xs text-indigo-400 font-mono">Ready to scan</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-indigo-200">--</span>
            <span className="text-indigo-400 text-sm font-medium">% Human Likelihood</span>
          </div>
        </div>
      </div>

      <footer className="mt-6 text-center">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
          Proactive Humanization Engine v1.0
        </p>
      </footer>
    </div>
  )
}

export default IndexPopup
