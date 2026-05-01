import { useState, useEffect } from "react"
import { Shield, Settings, Zap, Leaf, Activity, Wand2, Copy, Check, ChevronRight, PenLine, Trash2, Key, Globe, LayoutGrid, Monitor } from "lucide-react"
import { HUMANIZER_PROMPT, GRAMMAR_CHECK_HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"
import "~style.css"

const storage = new Storage()

function IndexPopup() {
  const [view, setView] = useState("main")
  const [mode, setMode] = useState("web") // "web" or "native"
  const [strategy, setStrategy] = useState("single")
  const [humanMode, setHumanMode] = useState("full") // "full" or "grammar"
  const [detectorScore, setDetectorScore] = useState<number | null>(null)
  const [copied, setCopied] = useState(false)
  
  const [gardenText, setGardenText] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [apiKey, setApiKey] = useState("")
  const [backendUrl, setBackendUrl] = useState("http://localhost:8000")
  const [webTarget, setWebTarget] = useState("chatgpt") // "chatgpt", "claude", "deepseek", "gemini"

  useEffect(() => {
    storage.get("mode").then((v) => v && setMode(v))
    storage.get("strategy").then((v) => v && setStrategy(v))
    storage.get("gardenText").then((v) => v && setGardenText(v))
    storage.get("apiKey").then((v) => v && setApiKey(v))
    storage.get("backendUrl").then((v) => v && setBackendUrl(v))
    storage.get("webTarget").then((v) => v && setWebTarget(v))
  }, [])

  const saveSetting = (key: string, value: string) => {
    storage.set(key, value)
  }

  const runDetection = async (text: string) => {
    if (!text.trim() || mode === "web") return 
    setError(null)
    try {
        const response = await fetch(`${backendUrl}/detect`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        })
        if (!response.ok) throw new Error("Backend unavailable")
        const data = await response.json()
        setDetectorScore(data.human_score)
    } catch (e) {
        setError("AI Detector requires a running backend.")
    }
  }

  const handleHumanizeGarden = async () => {
    if (!gardenText.trim() || isProcessing) return
    setIsProcessing(true)
    setError(null)
    
    const chosenPrompt = humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT
    
    if (mode === "web") {
        const fullInstruction = `${chosenPrompt}\n\nTEXT TO REWRITE:\n${gardenText}`
        try {
            await navigator.clipboard.writeText(fullInstruction)
            await storage.set("pendingWebPrompt", fullInstruction)
            
            let url = "https://chatgpt.com/"
            if (webTarget === "claude") url = "https://claude.ai/new"
            if (webTarget === "deepseek") url = "https://chat.deepseek.com/"
            if (webTarget === "gemini") url = "https://gemini.google.com/app"
            
            window.open(url, "_blank")
        } catch (e) {
            setError("Failed to copy to clipboard.")
        } finally {
            setIsProcessing(false)
        }
        return
    }

    try {
        const response = await fetch(`${backendUrl}/humanize`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                text: gardenText,
                strategy: strategy,
                custom_prompt: chosenPrompt,
                api_key: apiKey
            })
        })
        if (!response.ok) {
            const data = await response.json()
            throw new Error(data.detail || "Humanizer Engine Error")
        }
        const data = await response.json()
        setGardenText(data.humanized_text)
        setDetectorScore(data.scores.human_score)
    } catch (e: any) {
        setError(e.message || "Humanization failed.")
    } finally {
        setIsProcessing(false)
    }
  }

  const copyPrompt = () => {
    const p = humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT
    navigator.clipboard.writeText(p)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-[400px] min-h-[600px] bg-[#faf9f6] text-[#2d4a2b] font-sans antialiased overflow-hidden flex flex-col shadow-2xl border border-[#a4ac86]/20 relative">
      <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#a4ac86]/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#2d4a2b]/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <header className="relative flex items-center justify-between px-8 py-6 bg-white/30 backdrop-blur-xl border-b border-[#a4ac86]/20 z-20">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView("main")}>
          <div className="bg-[#2d4a2b] p-2 rounded-xl shadow-lg transition-all duration-300 group-hover:rotate-6">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#2d4a2b] uppercase" style={{ fontFamily: 'serif' }}>Humanizer</h1>
            <span className="text-[9px] font-bold text-[#7d8471] uppercase tracking-[0.2em]">Free Web Access</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
            <button onClick={() => setView("garden")} className={`p-2 rounded-lg transition-all ${view === "garden" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`} title="Workspace"><PenLine className="w-4.5 h-4.5" /></button>
            <button onClick={() => setView("prompter")} className={`p-2 rounded-lg transition-all ${view === "prompter" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`} title="Prompts"><Wand2 className="w-4.5 h-4.5" /></button>
            <button onClick={() => setView("settings")} className={`p-2 rounded-lg transition-all ${view === "settings" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471] hover:bg-[#a4ac86]/10"}`} title="Settings"><Settings className="w-4.5 h-4.5" /></button>
        </div>
      </header>

      <main className="relative flex-1 p-8 overflow-y-auto z-10 scrollbar-hide flex flex-col">
        {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-[11px] text-red-700 font-medium animate-in slide-in-from-top-2">
                {error}
            </div>
        )}

        {view === "main" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <section className="space-y-4 text-center px-4 text-[#7d8471]">
                <p className="text-sm font-medium leading-relaxed italic">"Nurture your machine-generated text into human-grade prose for free."</p>
            </section>
            
            <div className="space-y-4">
                <button onClick={() => setView("garden")} className="w-full bg-white/50 border border-[#a4ac86]/20 p-6 rounded-3xl flex items-center justify-between hover:bg-white transition-all shadow-sm group">
                    <div className="flex items-center gap-4">
                        <PenLine className="w-8 h-8 text-[#2d4a2b]" />
                        <div className="text-left">
                            <span className="block text-xs font-black uppercase tracking-widest">Humanize Workspace</span>
                            <span className="text-[10px] text-[#7d8471] font-medium uppercase tracking-tighter">Free Web Routing Active</span>
                        </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#a4ac86]" />
                </button>

                <button onClick={() => setView("prompter")} className="w-full bg-white/50 border border-[#a4ac86]/20 p-6 rounded-3xl flex items-center justify-between hover:bg-white transition-all shadow-sm group">
                    <div className="flex items-center gap-4">
                        <Wand2 className="w-8 h-8 text-[#2d4a2b]" />
                        <div className="text-left">
                            <span className="block text-xs font-black uppercase tracking-widest">Adversarial Seeds</span>
                            <span className="text-[10px] text-[#7d8471] font-medium uppercase tracking-tighter">Copy SOTA Prompt V2.0</span>
                        </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#a4ac86]" />
                </button>
            </div>

            <section className="bg-[#2d4a2b] rounded-3xl p-6 text-white shadow-xl shadow-[#2d4a2b]/20">
                <div className="flex items-center gap-2 mb-2">
                    <Monitor className="w-4 h-4 text-[#a4ac86]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#faf9f6]">Web LLM Hub</span>
                </div>
                <p className="text-xs opacity-90 leading-relaxed">Workspace now supports direct routing to **DeepSeek**, **Claude**, and **ChatGPT** (with auto-paste).</p>
            </section>
          </div>
        )}

        {view === "garden" && (
          <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300 h-full flex flex-col">
            <div className="flex items-center justify-between px-1">
                <div className="flex p-0.5 bg-[#f0eee9] rounded-lg">
                    <button onClick={() => setHumanMode("full")} className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider transition-all ${humanMode === "full" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471]"}`}>Humanize</button>
                    <button onClick={() => setHumanMode("grammar")} className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider transition-all ${humanMode === "grammar" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471]"}`}>Polish</button>
                </div>
                <button onClick={() => { setGardenText(""); storage.set("gardenText", ""); setDetectorScore(null) }} className="text-[#7d8471] hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
            
            <div className="flex-1 bg-white/60 border border-white rounded-[2rem] p-6 shadow-xl relative min-h-[300px] flex flex-col group">
                <textarea 
                    value={gardenText}
                    onChange={(e) => { setGardenText(e.target.value); storage.set("gardenText", e.target.value) }}
                    onBlur={() => runDetection(gardenText)}
                    placeholder="Paste text to process..."
                    className="flex-1 bg-transparent border-none focus:ring-0 text-[14px] leading-relaxed resize-none scrollbar-hide placeholder:text-[#a4ac86]/50"
                />
                
                {mode === "web" && (
                    <div className="mb-4 space-y-3 p-4 bg-[#f0eee9]/40 rounded-2xl border border-[#a4ac86]/10">
                        <label className="text-[9px] font-black uppercase tracking-[0.3em] text-[#7d8471] block px-1">Target Habitat</label>
                        <div className="grid grid-cols-4 gap-1">
                            {["chatgpt", "claude", "deepseek", "gemini"].map(t => (
                                <button key={t} onClick={() => { setWebTarget(t); saveSetting("webTarget", t) }} className={`py-1.5 rounded-lg text-[10px] font-bold capitalize transition-all ${webTarget === t ? "bg-[#2d4a2b] text-white" : "bg-white/40 text-[#7d8471] hover:bg-white/80"}`}>{t}</button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="pt-4 border-t border-[#a4ac86]/10 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-[#a4ac86] uppercase tracking-[0.2em] mb-1">Human %</span>
                        <div className="flex items-baseline gap-1">
                            <span className={`text-2xl font-black ${detectorScore !== null ? (detectorScore > 80 ? "text-green-600" : (detectorScore > 50 ? "text-amber-500" : "text-red-500")) : "text-[#2d4a2b]"}`}>{detectorScore !== null ? `${detectorScore}%` : "--"}</span>
                        </div>
                    </div>
                    <button 
                        onClick={handleHumanizeGarden}
                        disabled={isProcessing}
                        className={`py-3 px-8 rounded-full font-bold text-xs uppercase tracking-widest transition-all ${isProcessing ? "bg-[#a4ac86] text-white animate-pulse" : "bg-[#2d4a2b] text-white hover:shadow-lg active:scale-95"}`}
                    >
                        {isProcessing ? "Opening..." : "Cultivate"}
                    </button>
                </div>
            </div>
            <p className="text-[10px] text-[#7d8471] text-center italic px-4">
                {mode === "web" ? `Copies prompt and opens ${webTarget.toUpperCase()} for free humanization.` : "Uses backend adversarial loop (API Key Required)."}
            </p>
          </div>
        )}

        {view === "settings" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
             <h2 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#7d8471] px-1 text-center">Protocol Settings</h2>
             
             <div className="space-y-6">
                <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#a4ac86] flex items-center gap-2 px-1"><Zap className="w-3.5 h-3.5" /> LLM Engine Mode</label>
                    <div className="flex p-1 bg-[#f0eee9] rounded-2xl">
                        {["web", "native"].map(m => (
                            <button key={m} onClick={() => { setMode(m); saveSetting("mode", m) }} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${mode === m ? "bg-[#2d4a2b] text-white" : "text-[#7d8471]"}`}>{m === "web" ? "Free Web LLMs" : "Paid Native API"}</button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3 opacity-60 pointer-events-none group-hover:opacity-100 transition-opacity">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#a4ac86] flex items-center gap-2 px-1"><Key className="w-3.5 h-3.5" /> OpenAI API Key (Native Only)</label>
                    <input type="password" value={apiKey} onChange={(e) => { setApiKey(e.target.value); saveSetting("apiKey", e.target.value) }} placeholder="sk-..." className="w-full bg-[#f0eee9] border-none rounded-2xl px-5 py-3 text-sm" />
                </div>

                <div className="p-4 bg-white/40 border border-[#a4ac86]/10 rounded-2xl text-[10px] text-[#7d8471] leading-relaxed text-center italic">"Free Web Mode" takes advantage of free access on ChatGPT, DeepSeek, and Claude without requiring any keys.</div>
             </div>
          </div>
        )}

        {view === "prompter" && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="bg-white/70 border border-white p-8 rounded-[2.5rem] shadow-xl relative group">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex p-0.5 bg-[#f0eee9] rounded-lg">
                            <button onClick={() => setHumanMode("full")} className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider transition-all ${humanMode === "full" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471]"}`}>Humanizer</button>
                            <button onClick={() => setHumanMode("grammar")} className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider transition-all ${humanMode === "grammar" ? "bg-[#2d4a2b] text-white" : "text-[#7d8471]"}`}>Grammar</button>
                        </div>
                        <button onClick={copyPrompt} className={`p-2 rounded-xl transition-all ${copied ? "bg-green-100 text-green-700" : "bg-[#f0eee9] text-[#2d4a2b]"}`}>
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                    <div className="bg-[#faf9f6]/80 p-5 rounded-xl text-[12px] leading-relaxed text-[#2d4a2b] font-medium max-h-[220px] overflow-y-auto border border-[#a4ac86]/10 scrollbar-hide">
                        {humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT}
                    </div>
                </div>
                <button onClick={() => setView("main")} className="w-full py-4 bg-[#2d4a2b] text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-xl">Back to Home</button>
            </div>
        )}
      </main>

      <footer className="px-8 py-5 bg-[#f0eee9]/50 border-t border-[#a4ac86]/10 flex justify-between items-center text-[9px] text-[#7d8471] font-bold uppercase tracking-[0.2em]">
        <span>Build 1.0.6</span>
        <span className="flex items-center gap-1.5 text-[#2d4a2b]">
          <Shield className="w-3.5 h-3.5 opacity-60" /> Secure Protocol
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
