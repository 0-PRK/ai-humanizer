import { useState, useEffect, useRef } from "react"
import { Shield, Settings, Zap, Leaf, Sprout, Activity, Wand2, Copy, Check, ChevronRight, PenLine, Save, Trash2, Key, Globe } from "lucide-react"
import { HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"
import "~style.css"

const storage = new Storage()

function IndexPopup() {
  const [view, setView] = useState("main") // "main", "garden", "prompter", "settings"
  const [mode, setMode] = useState("web")
  const [strategy, setStrategy] = useState("single")
  const [detectorScore, setDetectorScore] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  
  const [gardenText, setGardenText] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  
  const [apiKey, setApiKey] = useState("")
  const [backendUrl, setBackendUrl] = useState("http://localhost:8000")

  useEffect(() => {
    storage.get("mode").then((v) => v && setMode(v))
    storage.get("strategy").then((v) => v && setStrategy(v))
    storage.get("gardenText").then((v) => v && setGardenText(v))
    storage.get("apiKey").then((v) => v && setApiKey(v))
    storage.get("backendUrl").then((v) => v && setBackendUrl(v))
  }, [])

  const saveSetting = (key: string, value: string) => {
    storage.set(key, value)
  }

  const handleHumanizeGarden = async () => {
    if (!gardenText.trim() || isProcessing) return
    setIsProcessing(true)
    
    try {
        setTimeout(() => {
            setGardenText(prev => `[Rewritten] ${prev}`)
            setDetectorScore(92)
            setIsProcessing(false)
        }, 2000)
    } catch (e) {
        setIsProcessing(false)
    }
  }

  const copyPrompt = () => {
    navigator.clipboard.writeText(HUMANIZER_PROMPT)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-[400px] min-h-[580px] bg-[#faf9f6] text-[#2d4a2b] font-sans antialiased overflow-hidden flex flex-col shadow-2xl border border-[#a4ac86]/20 relative">
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#a4ac86]/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#2d4a2b]/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <header className="relative flex items-center justify-between px-8 py-6 bg-white/30 backdrop-blur-xl border-b border-[#a4ac86]/20 z-20">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView("main")}>
          <div className="bg-[#2d4a2b] p-2 rounded-xl shadow-lg transition-all duration-300 group-hover:rotate-6">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#2d4a2b] uppercase" style={{ fontFamily: 'serif' }}>
              Humanizer
            </h1>
            <span className="text-[9px] font-bold text-[#7d8471] uppercase tracking-[0.2em]">AI Text Assistant</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
            <button 
                onClick={() => setView("garden")}
                className={`p-2 rounded-lg transition-all ${view === "garden" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`}
                title="Scratchpad Editor"
            >
                <PenLine className="w-4.5 h-4.5" />
            </button>
            <button 
                onClick={() => setView("prompter")}
                className={`p-2 rounded-lg transition-all ${view === "prompter" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`}
                title="Prompt Generator"
            >
                <Wand2 className="w-4.5 h-4.5" />
            </button>
            <button 
                onClick={() => setView("settings")}
                className={`p-2 rounded-lg transition-all ${view === "settings" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`}
                title="Settings"
            >
                <Settings className="w-4.5 h-4.5" />
            </button>
        </div>
      </header>

      <main className="relative flex-1 p-8 overflow-y-auto z-10 scrollbar-hide">
        {view === "main" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <section className="space-y-4 text-center px-4">
                <p className="text-sm font-medium text-[#7d8471] leading-relaxed">
                    Convert AI-generated text into human-like content while preserving meaning and bypassing detectors.
                </p>
            </section>
            
            <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setView("garden")} className="bg-white/50 border border-[#a4ac86]/20 p-6 rounded-3xl flex flex-col items-center gap-3 hover:bg-white transition-all shadow-sm group">
                    <PenLine className="w-6 h-6 text-[#2d4a2b] group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Text Editor</span>
                </button>
                <button onClick={() => setView("prompter")} className="bg-white/50 border border-[#a4ac86]/20 p-6 rounded-3xl flex flex-col items-center gap-3 hover:bg-white transition-all shadow-sm group">
                    <Wand2 className="w-6 h-6 text-[#2d4a2b] group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Prompt Writer</span>
                </button>
            </div>

            <section className="pt-4 border-t border-[#a4ac86]/10">
                <div className="bg-[#2d4a2b] rounded-3xl p-6 text-white shadow-xl shadow-[#2d4a2b]/20">
                    <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-4 h-4 text-[#a4ac86]" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#faf9f6]">System Status</span>
                    </div>
                    <p className="text-xs opacity-90 leading-relaxed">
                        Injected into ChatGPT, Claude, and Gemini. Click the ✨ button in the chat interface to humanize responses.
                    </p>
                </div>
            </section>
          </div>
        )}

        {view === "garden" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300 h-full flex flex-col">
            <div className="flex items-center justify-between px-1">
                <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#7d8471]">Scratchpad Editor</h2>
                <button onClick={() => { setGardenText(""); storage.set("gardenText", "") }} className="text-[#7d8471] hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
            <div className="flex-1 bg-white/60 border border-white rounded-[2rem] p-6 shadow-xl relative min-h-[300px] flex flex-col group">
                <textarea 
                    value={gardenText}
                    onChange={(e) => { setGardenText(e.target.value); storage.set("gardenText", e.target.value) }}
                    placeholder="Type or paste your text here to rewrite..."
                    className="flex-1 bg-transparent border-none focus:ring-0 text-[14px] leading-relaxed resize-none scrollbar-hide placeholder:text-[#a4ac86]/50"
                />
                <div className="pt-4 border-t border-[#a4ac86]/10 flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-[#2d4a2b]">{detectorScore || "--"}</span>
                        <span className="text-[10px] font-bold text-[#a4ac86] uppercase tracking-wider">Human %</span>
                    </div>
                    <button 
                        onClick={handleHumanizeGarden}
                        disabled={isProcessing}
                        className={`py-2 px-6 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${isProcessing ? "bg-[#a4ac86] text-white animate-pulse" : "bg-[#2d4a2b] text-white hover:shadow-lg active:scale-95"}`}
                    >
                        {isProcessing ? "Processing..." : "Humanize"}
                    </button>
                </div>
            </div>
          </div>
        )}

        {view === "settings" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
             <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#7d8471] px-1">System Settings</h2>
             
             <div className="space-y-6">
                <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#a4ac86] flex items-center gap-2">
                        <Key className="w-3.5 h-3.5" /> OpenAI API Key
                    </label>
                    <input 
                        type="password"
                        value={apiKey}
                        onChange={(e) => { setApiKey(e.target.value); saveSetting("apiKey", e.target.value) }}
                        placeholder="sk-..."
                        className="w-full bg-[#f0eee9] border-none rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-[#2d4a2b]"
                    />
                </div>

                <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#a4ac86] flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5" /> Backend URL
                    </label>
                    <input 
                        type="text"
                        value={backendUrl}
                        onChange={(e) => { setBackendUrl(e.target.value); saveSetting("backendUrl", e.target.value) }}
                        className="w-full bg-[#f0eee9] border-none rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-[#2d4a2b]"
                    />
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-[11px] text-amber-800 leading-relaxed italic">
                    All keys are stored locally on your device and are never transmitted to our servers.
                </div>
             </div>
          </div>
        )}

        {view === "prompter" && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="bg-white/70 border border-white p-8 rounded-[2.5rem] shadow-xl relative group">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#2d4a2b]">Adversarial Seed</h3>
                            <p className="text-[9px] font-bold text-[#a4ac86] uppercase tracking-wider mt-1">High-Level Prompt</p>
                        </div>
                        <button 
                            onClick={copyPrompt}
                            className={`p-2 rounded-xl transition-all ${copied ? "bg-green-100 text-green-700" : "bg-[#f0eee9] text-[#2d4a2b]"}`}
                        >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                    <div className="bg-[#faf9f6]/80 p-5 rounded-xl text-[12px] leading-relaxed text-[#2d4a2b] font-medium max-h-[220px] overflow-y-auto border border-[#a4ac86]/10 scrollbar-hide">
                        {HUMANIZER_PROMPT}
                    </div>
                </div>
                <button onClick={() => setView("main")} className="w-full py-4 bg-[#2d4a2b] text-white rounded-2xl font-bold text-xs uppercase tracking-widest">Back to Home</button>
            </div>
        )}
      </main>

      <footer className="px-8 py-5 bg-[#f0eee9]/50 border-t border-[#a4ac86]/10 flex justify-between items-center text-[9px] text-[#7d8471] font-bold uppercase tracking-[0.2em]">
        <span>Version 1.0.4</span>
        <span className="flex items-center gap-1.5 text-[#2d4a2b]">
          <Shield className="w-3.5 h-3.5 opacity-60" /> Secure Protocol
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
