import type { PlasmoCSConfig } from "plasmo"
import { HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"

const storage = new Storage()

export const config: PlasmoCSConfig = {
  matches: [
    "https://kimi.moonshot.cn/*",
    "https://www.kimi.com/*",
    "https://kimi.ai/*"
  ],
  all_frames: true
}

const handleAutoPaste = async () => {
  const data = await storage.get("pendingAction") as any
  if (!data || data.target !== "kimi") return
  await storage.remove("pendingAction")

  const attemptPaste = () => {
    // Try multiple common selectors for Kimi's input area
    const input = document.querySelector('div[contenteditable="true"]') || 
                  document.querySelector('textarea') ||
                  document.querySelector('.m-input-area')
                  
    if (input) {
        input.focus()
        const fullPrompt = `${data.prompt}\n\nTEXT:\n${data.text}`
        if (input instanceof HTMLTextAreaElement) {
            input.value = fullPrompt
        } else {
            document.execCommand("selectAll", false, null)
            document.execCommand("insertText", false, fullPrompt)
        }
        input.dispatchEvent(new Event("input", { bubbles: true }))
        return true
    }
    return false
  }

  let attempts = 0
  const interval = setInterval(() => {
    if (attemptPaste() || attempts > 20) clearInterval(interval)
    attempts++
  }, 500)
}

const injectHumanizer = () => {
  // Target the area where the send/upload buttons are
  const target = document.querySelector('.m-input-area') || 
                 document.querySelector('.chat-input-container') ||
                 document.querySelector('div[contenteditable="true"]')?.parentElement
                 
  if (!target || target.parentElement?.querySelector('.humanizer-root')) return

  const root = document.createElement("div")
  root.className = "humanizer-root"
  root.style.cssText = "display: inline-flex; margin-right: 8px; vertical-align: middle;"
  const shadow = root.attachShadow({ mode: "open" })
  const btn = document.createElement("button")
  btn.innerHTML = `✨ Humanize`
  btn.style.cssText = `background: #4f46e5; color: white; border: none; padding: 6px 12px; border-radius: 20px; font-family: sans-serif; font-size: 11px; font-weight: bold; cursor: pointer;`
  
  btn.onclick = (e) => {
    e.preventDefault()
    const input = (document.querySelector('div[contenteditable="true"]') || document.querySelector('textarea')) as HTMLElement
    if (input) {
      const text = input instanceof HTMLTextAreaElement ? input.value : input.innerText
      const humanized = `${HUMANIZER_PROMPT}\n\nTEXT:\n${text}`
      if (input instanceof HTMLTextAreaElement) { input.value = humanized } 
      else { input.focus(); document.execCommand("selectAll", false, null); document.execCommand("insertText", false, humanized); }
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
  }
  shadow.appendChild(btn)
  target.prepend(root)
}

const observer = new MutationObserver(() => injectHumanizer())
observer.observe(document.body, { childList: true, subtree: true })
injectHumanizer()
handleAutoPaste()
