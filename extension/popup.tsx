import { useState, useEffect } from "react"
import { Shield, Zap, Leaf, Activity, Wand2, Copy, Check, ChevronRight, PenLine, Trash2, Monitor, ExternalLink, Radar, Sparkles } from "lucide-react"
import { HUMANIZER_PROMPT, GRAMMAR_CHECK_HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"
import "~style.css"

const storage = new Storage()

const DETECTORS = [
  { name: "Grammarly", url: "https://www.grammarly.com/ai-detector" },
  { name: "QuillBot", url: "https://quillbot.com/ai-content-detector" },
  { name: "ZeroGPT", url: "https://www.zerogpt.com/" },
  { name: "Copyleaks", url: "https://copyleaks.com/ai-content-detector" }
]

const MODELS = [
  { id: "chatgpt", label: "GPT", color: "bg-[#10a37f]" },
  { id: "claude", label: "Claude", color: "bg-[#d97706]" },
  { id: "deepseek", label: "Seek", color: "bg-[#4f46e5]" },
  { id: "gemini", label: "Gemini", color: "bg-[#1a73e8]" },
  { id: "kimi", label: "Kimi", color: "bg-[#4f46e5]" }
]

function IndexPopup() {
  const [view, setView] = useState("main") 
  const [humanMode, setHumanMode] = useState("full")
  const [copied, setCopied] = useState(false)
  const [gardenText, setGardenText] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [webTarget, setWebTarget] = useState("chatgpt")

  useEffect(() => {
    storage.get("gardenText").then((v) => v && setGardenText(v))
    storage.get("webTarget").then((v) => v && setWebTarget(v))
    storage.get("humanMode").then((v) => v && setHumanMode(v))
  }, [])

  const handleAction = async () => {
    if (!gardenText.trim() || isProcessing) return
    setIsProcessing(true)
    const chosenPrompt = humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT
    await storage.set("pendingAction", { target: webTarget, text: gardenText, prompt: chosenPrompt })

    let url = "https://chatgpt.com/"
    if (webTarget === "claude") url = "https://claude.ai/new"
    if (webTarget === "deepseek") url = "https://chat.deepseek.com/"
    if (webTarget === "gemini") url = "https://gemini.google.com/app"
    if (webTarget === "kimi") url = "https://www.kimi.com/"
    
    window.open(url, "_blank")
    setIsProcessing(false)
  }

  const copyPrompt = () => {
    const p = humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT
    navigator.clipboard.writeText(p)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-[420px] h-[640px] bg-[#faf9f6] text-[#2d4a2b] font-sans antialiased overflow-hidden flex flex-col shadow-2xl relative">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#a4ac86]/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2d4a2b]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Modern Fixed Header */}
      <header className="relative flex items-center justify-between px-8 py-7 bg-[#faf9f6]/60 backdrop-blur-xl border-b border-[#a4ac86]/15 z-30">
        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setView("main")}>
          <div className="bg-[#2d4a2b] p-2.5 rounded-[1.25rem] shadow-2xl shadow-[#2d4a2b]/20 group-hover:scale-105 transition-all duration-500 ring-4 ring-white/50">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-[#2d4a2b] leading-none" style={{ fontFamily: 'Georgia, serif' }}>Humanizer</h1>
            <span className="text-[10px] font-bold text-[#7d8471] uppercase tracking-[0.3em] mt-1 block">Pro Suite</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <button onClick={() => setView("garden")} className={`p-3 rounded-2xl transition-all duration-300 ${view === "garden" ? "bg-[#2d4a2b] text-white shadow-xl" : "bg-white/50 text-[#7d8471] hover:bg-white"}`} title="Workspace"><PenLine className="w-5 h-5" /></button>
            <button onClick={() => setView("detectors")} className={`p-3 rounded-2xl transition-all duration-300 ${view === "detectors" ? "bg-[#2d4a2b] text-white shadow-xl" : "bg-white/50 text-[#7d8471] hover:bg-white"}`} title="Scan Center"><Radar className="w-5 h-5" /></button>
        </div>
      </header>

      <main className="relative flex-1 flex flex-col overflow-hidden z-20">
        {view === "main" && (
          <div className="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out flex-1 flex flex-col justify-center">
            <section className="space-y-4 text-center px-2">
                <h2 className="text-3xl font-black tracking-tighter text-[#2d4a2b] leading-[1.1]">Elite Stealth <br/>Writing Protocol.</h2>
                <p className="text-[13px] font-medium text-[#7d8471] leading-relaxed max-w-[280px] mx-auto italic opacity-80">"Advanced adversarial linguistic disruption for 0% AI detection probability."</p>
            </section>
            
            <div className="space-y-4">
                <button onClick={() => setView("garden")} className="w-full bg-white border border-[#a4ac86]/20 p-7 rounded-[2.5rem] flex items-center justify-between hover:shadow-2xl hover:shadow-[#a4ac86]/20 hover:-translate-y-1 transition-all group text-left">
                    <div className="flex items-center gap-5">
                        <div className="bg-[#f0eee9] p-4 rounded-3xl group-hover:bg-[#2d4a2b] group-hover:text-white transition-colors duration-500">
                            <PenLine className="w-8 h-8" />
                        </div>
                        <div>
                            <span className="block text-sm font-black uppercase tracking-widest text-[#2d4a2b]">Open Workspace</span>
                            <span className="text-[11px] text-[#7d8471] font-bold uppercase tracking-tighter opacity-60">Full-Bleed Document Editor</span>
                        </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-[#a4ac86] group-hover:translate-x-1 transition-transform" />
                </button>

                <button onClick={() => setView("prompter")} className="w-full bg-white border border-[#a4ac86]/20 p-7 rounded-[2.5rem] flex items-center justify-between hover:shadow-2xl hover:shadow-[#a4ac86]/20 hover:-translate-y-1 transition-all group text-left">
                    <div className="flex items-center gap-5">
                        <div className="bg-[#f0eee9] p-4 rounded-3xl group-hover:bg-[#2d4a2b] group-hover:text-white transition-colors duration-500">
                            <Wand2 className="w-8 h-8" />
                        </div>
                        <div>
                            <span className="block text-sm font-black uppercase tracking-widest text-[#2d4a2b]">Master Seeds</span>
                            <span className="text-[11px] text-[#7d8471] font-bold uppercase tracking-tighter opacity-60">Get Advanced V3 Prompts</span>
                        </div>
                    </div>
                    <ChevronRight className="w-6 h-6 text-[#a4ac86] group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
          </div>
        )}

        {view === "garden" && (
          <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-8 duration-500">
            {/* Toolbar */}
            <div className="px-8 pt-6 pb-4 flex items-center justify-between bg-white/20">
                <div className="flex p-1 bg-[#f0eee9] rounded-[1.25rem] shadow-inner">
                    <button onClick={() => { setHumanMode("full"); storage.set("humanMode", "full") }} className={`px-5 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${humanMode === "full" ? "bg-[#2d4a2b] text-white shadow-lg" : "text-[#7d8471]"}`}>Humanize</button>
                    <button onClick={() => { setHumanMode("grammar"); storage.set("humanMode", "grammar") }} className={`px-5 py-2 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${humanMode === "grammar" ? "bg-[#2d4a2b] text-white shadow-lg" : "text-[#7d8471]"}`}>Polish</button>
                </div>
                <button onClick={() => { setGardenText(""); storage.set("gardenText", "") }} className="p-3 text-[#7d8471] hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all"><Trash2 className="w-5 h-5" /></button>
            </div>
            
            {/* Editor Area */}
            <div className="flex-1 px-8 pb-6 flex flex-col min-h-0">
                <div className="flex-1 bg-white border border-[#a4ac86]/20 rounded-[3rem] p-8 shadow-2xl flex flex-col group relative">
                    <textarea 
                        value={gardenText}
                        onChange={(e) => { setGardenText(e.target.value); storage.set("gardenText", e.target.value) }}
                        placeholder={humanMode === "grammar" ? "Draft human report for polishing..." : "Paste AI generated content..."}
                        className="flex-1 bg-transparent border-none focus:ring-0 text-[16px] font-medium leading-relaxed resize-none scrollbar-hide placeholder:text-[#a4ac86]/30 text-[#2d4a2b] selection:bg-[#2d4a2b] selection:text-white"
                        style={{ height: '100%' }}
                    />
                    
                    {/* Floating Habitat Selector */}
                    <div className="mt-6 space-y-4 pt-6 border-t border-[#f0eee9]">
                        <div className="flex items-center justify-between px-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#a4ac86]">Target Habitat</span>
                            <span className="text-[9px] font-bold text-[#7d8471] bg-[#f0eee9] px-2 py-0.5 rounded-full capitalize">{webTarget}</span>
                        </div>
                        <div className="flex gap-2 justify-between">
                            {MODELS.map(m => (
                                <button 
                                    key={m.id} 
                                    onClick={() => { setWebTarget(m.id); storage.set("webTarget", m.id) }} 
                                    className={`flex-1 py-3.5 rounded-2xl text-[11px] font-black transition-all duration-500 transform active:scale-95 ${webTarget === m.id ? "bg-[#2d4a2b] text-white shadow-xl -translate-y-1" : "bg-[#f0eee9] text-[#7d8471] hover:bg-white border border-transparent hover:border-[#a4ac86]/20"}`}
                                >
                                    {m.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button 
                        onClick={handleAction}
                        disabled={isProcessing}
                        className={`w-full mt-6 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-3 shadow-2xl ${isProcessing ? "bg-[#a4ac86] text-white animate-pulse" : "bg-[#2d4a2b] text-white hover:shadow-[#2d4a2b]/30 active:scale-95"}`}
                    >
                        {isProcessing ? "Nurturing..." : <>Inject Protocol <ExternalLink className="w-4 h-4" /></>}
                    </button>
                </div>
            </div>
          </div>
        )}

        {view === "detectors" && (
            <div className="p-8 space-y-8 animate-in fade-in slide-in-from-left-8 duration-500">
                <div className="text-center space-y-3">
                    <h2 className="text-2xl font-black tracking-tight text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>Scan Center</h2>
                    <p className="text-[11px] text-[#7d8471] font-bold uppercase tracking-widest opacity-60">Verification Terminals</p>
                </div>

                <div className="grid gap-4">
                    {DETECTORS.map(d => (
                        <a 
                            key={d.name}
                            href={d.url} 
                            target="_blank" 
                            className="bg-white border border-[#a4ac86]/20 p-6 rounded-[2.25rem] flex items-center justify-between hover:shadow-2xl hover:shadow-[#a4ac86]/20 hover:-translate-y-1 transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="bg-[#f0eee9] p-3 rounded-2xl group-hover:bg-[#2d4a2b] group-hover:text-white transition-colors duration-500">
                                    <Radar className="w-5 h-5" />
                                </div>
                                <span className="text-sm font-black uppercase tracking-widest text-[#2d4a2b]">{d.name}</span>
                            </div>
                            <ExternalLink className="w-5 h-5 text-[#a4ac86]" />
                        </a>
                    ))}
                </div>

                <button onClick={() => setView("main")} className="w-full py-5 bg-white border border-[#2d4a2b] text-[#2d4a2b] rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-[#2d4a2b] hover:text-white transition-all">Return Home</button>
            </div>
        )}

        {view === "prompter" && (
            <div className="p-8 space-y-6 animate-in zoom-in-95 duration-500 h-full flex flex-col">
                <div className="flex-1 bg-white border border-[#a4ac86]/20 p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-black tracking-tight text-[#2d4a2b]" style={{ fontFamily: 'serif' }}>Master Seed</h3>
                            <span className="text-[10px] font-bold text-[#a4ac86] uppercase tracking-[0.3em]">Adversarial Protocol V3</span>
                        </div>
                        <button onClick={copyPrompt} className={`p-4 rounded-3xl transition-all duration-500 ${copied ? "bg-green-100 text-green-700" : "bg-[#f0eee9] hover:bg-[#2d4a2b] hover:text-white"}`}>
                            {copied ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                        </button>
                    </div>
                    <div className="flex-1 bg-[#faf9f6] p-8 rounded-[2rem] text-[14px] leading-relaxed text-[#2d4a2b] font-medium overflow-y-auto custom-scrollbar border border-[#f0eee9]">
                        {humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT}
                    </div>
                </div>
                <button onClick={() => setView("main")} className="w-full py-5 bg-[#2d4a2b] text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-xl active:scale-95 transition-all">Close Terminal</button>
            </div>
        )}
      </main>

      <footer className="px-10 py-6 bg-[#f0eee9]/40 border-t border-[#a4ac86]/10 flex justify-between items-center text-[10px] text-[#7d8471] font-black uppercase tracking-[0.3em]">
        <span>Build 1.3.0</span>
        <span className="flex items-center gap-2 text-[#2d4a2b] opacity-80">
          <Shield className="w-4 h-4" /> Rooted
        </span>
      </footer>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #a4ac86; border-radius: 10px; }
        textarea::placeholder { font-weight: 700; opacity: 0.3; text-transform: uppercase; letter-spacing: 0.1em; font-size: 12px; }
      `}</style>
    </div>
  )
}

export default IndexPopup
