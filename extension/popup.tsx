import { useState, useEffect } from "react"
import { Shield, Zap, Activity, Wand2, Copy, Check, ChevronRight, PenLine, Trash2, Monitor, ExternalLink, Radar, Sparkles } from "lucide-react"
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
  { id: "chatgpt", label: "GPT" },
  { id: "claude", label: "Claude" },
  { id: "deepseek", label: "Seek" },
  { id: "gemini", label: "Gemini" },
  { id: "kimi", label: "Kimi" }
]

function IndexPopup() {
  const [view, setView] = useState("main") // main, workspace, prompter, scan
  const [humanMode, setHumanMode] = useState("grammar") 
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
    <div className="w-[380px] h-[580px] bg-white text-[#1a1a1a] font-sans antialiased overflow-hidden flex flex-col shadow-xl border border-gray-100">
      
      {/* Professional Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white/90 backdrop-blur-md z-30 shrink-0">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView("main")}>
          <div className="bg-[#2d4a2b] w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-green-900/10 transition-transform active:scale-95">
            <span className="text-white font-black text-xl leading-none">H</span>
          </div>
          <div>
            <h1 className="text-[14px] font-black tracking-tight uppercase leading-none">Humanizer</h1>
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1 block">AI Writing Assistant</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
            <button onClick={() => setView("workspace")} className={`p-2 rounded-lg transition-all ${view === "workspace" ? "bg-[#2d4a2b] text-white" : "text-gray-400 hover:bg-gray-100"}`} title="Writing Workspace"><PenLine className="w-4 h-4" /></button>
            <button onClick={() => setView("prompter")} className={`p-2 rounded-lg transition-all ${view === "prompter" ? "bg-[#2d4a2b] text-white" : "text-gray-400 hover:bg-gray-100"}`} title="Master Protocols"><Wand2 className="w-4 h-4" /></button>
            <button onClick={() => setView("scan")} className={`p-2 rounded-lg transition-all ${view === "scan" ? "bg-[#2d4a2b] text-white" : "text-gray-400 hover:bg-gray-100"}`} title="AI Scan Center"><Radar className="w-4 h-4" /></button>
        </div>
      </header>

      <main className="flex-1 flex flex-col overflow-y-auto bg-gray-50/30 scrollbar-hide">
        {view === "main" && (
          <div className="p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-2 py-4">
                <h2 className="text-2xl font-black tracking-tight text-[#2d4a2b]">Stealth Protocol.</h2>
                <p className="text-[12px] font-medium text-gray-500 leading-relaxed px-4 text-center">Professional rewriting for AI drafts. Bypasses all modern detectors.</p>
            </div>
            
            <div className="space-y-3">
                <button onClick={() => setView("workspace")} className="w-full bg-white border border-gray-200/60 p-5 rounded-2xl flex items-center justify-between hover:border-[#2d4a2b]/30 hover:bg-white transition-all group">
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-xl group-hover:bg-[#2d4a2b] group-hover:text-white transition-colors"><PenLine className="w-5 h-5" /></div>
                        <div className="text-left">
                            <span className="block text-xs font-black uppercase tracking-widest text-[#2d4a2b]">Writing Workspace</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Humanize and Polish</span>
                        </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-1 transition-transform" />
                </button>

                <button onClick={() => setView("prompter")} className="w-full bg-white border border-gray-200/60 p-5 rounded-2xl flex items-center justify-between hover:border-[#2d4a2b]/30 hover:bg-white transition-all group">
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-xl group-hover:bg-[#2d4a2b] group-hover:text-white transition-colors"><Wand2 className="w-5 h-5" /></div>
                        <div className="text-left">
                            <span className="block text-xs font-black uppercase tracking-widest text-[#2d4a2b]">Master Protocols</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">V3 Adversarial Prompts</span>
                        </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-1 transition-transform" />
                </button>

                <button onClick={() => setView("scan")} className="w-full bg-white border border-gray-200/60 p-5 rounded-2xl flex items-center justify-between hover:border-[#2d4a2b]/30 hover:bg-white transition-all group">
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-xl group-hover:bg-[#2d4a2b] group-hover:text-white transition-colors"><Radar className="w-5 h-5" /></div>
                        <div className="text-left">
                            <span className="block text-xs font-black uppercase tracking-widest text-[#2d4a2b]">Scan Center</span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">Verify Stealth Score</span>
                        </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="bg-[#2d4a2b] rounded-2xl p-5 text-white shadow-xl shadow-green-900/20">
                <div className="flex items-center gap-2 mb-1.5 text-green-200">
                    <Monitor className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Active Defense</span>
                </div>
                <p className="text-[11px] font-medium leading-relaxed opacity-90">Seamlessly integrated into ChatGPT, Claude, and Gemini. Click the ✨ button in chat to wrap instantly.</p>
            </div>
            
            <div className="h-4 shrink-0" />
          </div>
        )}

        {view === "workspace" && (
          <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="px-6 py-3 flex items-center justify-between bg-white border-b border-gray-100 shrink-0">
                <div className="flex p-1 bg-gray-100 rounded-xl">
                    <button onClick={() => { setHumanMode("grammar"); storage.set("humanMode", "grammar") }} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${humanMode === "grammar" ? "bg-[#2d4a2b] text-white shadow-md" : "text-gray-400"}`}>Polish</button>
                    <button onClick={() => { setHumanMode("full"); storage.set("humanMode", "full") }} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${humanMode === "full" ? "bg-[#2d4a2b] text-white shadow-md" : "text-gray-400"}`}>Humanize</button>
                </div>
                <button onClick={() => { setGardenText(""); storage.set("gardenText", "") }} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
            </div>
            
            <div className="flex-1 p-5 flex flex-col min-h-0 bg-white">
                <div className="flex-1 flex flex-col min-h-0">
                    <textarea 
                        value={gardenText}
                        onChange={(e) => { setGardenText(e.target.value); storage.set("gardenText", e.target.value) }}
                        placeholder={humanMode === "grammar" ? "Paste draft for grammar and voice polish..." : "Paste AI text for stealth humanization..."}
                        className="flex-1 bg-gray-50/30 border border-gray-100 rounded-2xl p-5 text-[14px] font-medium leading-relaxed resize-none focus:ring-1 focus:ring-[#2d4a2b]/20 focus:border-[#2d4a2b]/20 text-[#1a1a1a]"
                    />
                </div>
                
                <div className="mt-4 space-y-4 shrink-0">
                    <div className="flex items-center justify-between px-1">
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Rewrite Engine</span>
                        <span className="text-[9px] font-bold text-[#2d4a2b] bg-green-50 px-2 py-0.5 rounded capitalize">{webTarget} Habitat</span>
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide py-1">
                        {MODELS.map(m => (
                            <button 
                                key={m.id} 
                                onClick={() => { setWebTarget(m.id); storage.set("webTarget", m.id) }} 
                                className={`flex-1 min-w-[60px] py-2 rounded-lg text-[10px] font-black transition-all ${webTarget === m.id ? "bg-[#2d4a2b] text-white shadow-md" : "bg-gray-100 text-gray-400 hover:bg-gray-200"}`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    <button 
                        onClick={handleAction}
                        disabled={isProcessing}
                        className="w-full py-4 bg-[#2d4a2b] text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-green-900/10 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                    >
                        {isProcessing ? "Processing..." : <>Inject & Rewrite <ExternalLink className="w-3.5 h-3.5" /></>}
                    </button>
                </div>
            </div>
          </div>
        )}

        {view === "prompter" && (
            <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="px-6 py-3 flex items-center justify-between bg-white border-b border-gray-100 shrink-0">
                    <div className="flex p-1 bg-gray-100 rounded-xl">
                        <button onClick={() => { setHumanMode("grammar"); storage.set("humanMode", "grammar") }} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${humanMode === "grammar" ? "bg-[#2d4a2b] text-white shadow-md" : "text-gray-400"}`}>Polish</button>
                        <button onClick={() => { setHumanMode("full"); storage.set("humanMode", "full") }} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${humanMode === "full" ? "bg-[#2d4a2b] text-white shadow-md" : "text-gray-400"}`}>Humanize</button>
                    </div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mr-2">V3 Protocol</span>
                </div>

                <div className="flex-1 p-6 flex flex-col min-h-0 bg-white">
                    <div className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl p-6 relative flex flex-col overflow-hidden">
                        <textarea 
                            readOnly 
                            value={humanMode === "grammar" ? GRAMMAR_CHECK_HUMANIZER_PROMPT : HUMANIZER_PROMPT}
                            className="flex-1 bg-transparent border-none focus:ring-0 text-[13px] leading-relaxed text-gray-600 font-medium resize-none scrollbar-hide"
                        />
                        <button 
                            onClick={copyPrompt}
                            className={`absolute top-4 right-4 p-3 rounded-xl transition-all ${copied ? "bg-green-500 text-white shadow-lg" : "bg-white text-[#2d4a2b] shadow-md hover:scale-105 border border-gray-100"}`}
                        >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                    <button onClick={() => setView("main")} className="w-full py-4 mt-6 bg-[#2d4a2b] text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-green-900/10 active:scale-[0.98] transition-all">Back to Home</button>
                </div>
            </div>
        )}

        {view === "scan" && (
            <div className="p-8 space-y-4 animate-in fade-in duration-300 overflow-y-auto scrollbar-hide">
                <div className="text-center mb-6">
                    <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-[#2d4a2b]">Scan Center</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Cross-Platform Verification</p>
                </div>
                <div className="grid gap-2">
                    {DETECTORS.map(d => (
                        <a key={d.name} href={d.url} target="_blank" className="bg-white border border-gray-100 p-5 rounded-2xl flex items-center justify-between hover:border-[#2d4a2b]/30 hover:shadow-lg transition-all group">
                            <span className="text-[11px] font-black uppercase tracking-widest">{d.name}</span>
                            <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-[#2d4a2b]" />
                        </a>
                    ))}
                </div>
                <button onClick={() => setView("main")} className="w-full py-4 mt-6 bg-[#2d4a2b] text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-green-900/10 active:scale-[0.98] transition-all">Back to Home</button>
                <div className="h-4 shrink-0" />
            </div>
        )}
      </main>

      <footer className="px-6 py-4 bg-white border-t border-gray-50 flex justify-between items-center text-[9px] text-gray-300 font-black uppercase tracking-widest shrink-0">
        <span>Build 1.4.5</span>
        <span className="flex items-center gap-1.5 text-gray-400">
          <Shield className="w-3 h-3" /> Secure Protocol
        </span>
      </footer>
    </div>
  )
}

export default IndexPopup
