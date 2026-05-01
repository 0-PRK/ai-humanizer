import type { PlasmoCSConfig } from "plasmo"
import { HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"

const storage = new Storage()

export const config: PlasmoCSConfig = {
  matches: ["https://chat.deepseek.com/*"],
  all_frames: true
}

/**
 * Handle Auto-Pasting from Workspace
 */
const handleAutoPaste = async () => {
  const pendingPrompt = await storage.get("pendingWebPrompt")
  if (!pendingPrompt) return
  await storage.remove("pendingWebPrompt")

  const attemptPaste = () => {
    const input = document.querySelector('textarea') as HTMLTextAreaElement
    if (input) {
        input.value = pendingPrompt
        input.dispatchEvent(new Event("input", { bubbles: true }))
        
        setTimeout(() => {
            const sendBtn = document.querySelector('div[role="button"][aria-label="Send"], button.ds-icon-button') as HTMLElement
            if (sendBtn) sendBtn.click()
        }, 500)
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
  const target = document.querySelector('.ds-textarea-wrapper')
  if (!target || target.parentElement?.querySelector('.humanizer-root')) return

  const root = document.createElement("div")
  root.className = "humanizer-root"
  root.style.cssText = "position: absolute; left: -100px; top: 10px; z-index: 100;"

  const shadow = root.attachShadow({ mode: "open" })
  const btn = document.createElement("button")
  btn.innerHTML = `<span>✨</span>`
  btn.style.cssText = `
    background: #2d4a2b;
    color: white;
    border: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  `
  
  btn.onclick = () => {
    const input = document.querySelector('textarea') as HTMLTextAreaElement
    if (input) {
      input.value = `${HUMANIZER_PROMPT}\n\nTEXT TO REWRITE:\n${input.value}`
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
  }

  shadow.appendChild(btn)
  target.appendChild(root)
}

const observer = new MutationObserver(() => injectHumanizer())
observer.observe(document.body, { childList: true, subtree: true })

injectHumanizer()
handleAutoPaste()
