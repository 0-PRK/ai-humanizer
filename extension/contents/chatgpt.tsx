import type { PlasmoCSConfig } from "plasmo"
import { HUMANIZER_PROMPT } from "~core/prompts"
import { Storage } from "@plasmohq/storage"

const storage = new Storage()

export const config: PlasmoCSConfig = {
  matches: ["https://chatgpt.com/*"],
  all_frames: true
}

/**
 * Handle Auto-Pasting from Workspace
 */
const handleAutoPaste = async () => {
  const pendingPrompt = await storage.get("pendingWebPrompt")
  if (!pendingPrompt) return

  // Clear immediately to prevent loops
  await storage.remove("pendingWebPrompt")

  const attemptPaste = () => {
    const input = document.querySelector('div[contenteditable="true"], textarea') as HTMLElement
    if (input) {
        input.focus()
        if (input instanceof HTMLTextAreaElement) {
            input.value = pendingPrompt
        } else {
            document.execCommand("selectAll", false, null)
            document.execCommand("insertText", false, pendingPrompt)
        }
        input.dispatchEvent(new Event("input", { bubbles: true }))
        
        // Try to click send after a short delay
        setTimeout(() => {
            const sendBtn = document.querySelector('button[data-testid="send-button"], button[aria-label="Send prompt"]') as HTMLButtonElement
            if (sendBtn) sendBtn.click()
        }, 500)
        
        return true
    }
    return false
  }

  // Poll for input availability
  let attempts = 0
  const interval = setInterval(() => {
    if (attemptPaste() || attempts > 20) {
        clearInterval(interval)
    }
    attempts++
  }, 500)
}

/**
 * Robust Injector using Shadow DOM and MutationObserver
 */
const injectHumanizer = () => {
  const selectors = [
    'div[data-testid="composer-background"]',
    'form div.flex.w-full.items-center',
    '#prompt-textarea'
  ]
  
  let target: HTMLElement | null = null
  for (const s of selectors) {
    target = document.querySelector(s) as HTMLElement
    if (target) break
  }

  if (!target || target.parentElement?.querySelector('.humanizer-root')) return

  const root = document.createElement("div")
  root.className = "humanizer-root"
  root.style.display = "inline-flex"
  root.style.marginRight = "8px"
  root.style.verticalAlign = "middle"

  const shadow = root.attachShadow({ mode: "open" })
  const btn = document.createElement("button")
  btn.innerHTML = `<span>✨</span> <span>Humanize</span>`
  btn.style.cssText = `
    background: #2d4a2b;
    color: #faf9f6;
    border: none;
    padding: 6px 14px;
    border-radius: 9999px;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: all 0.2s ease;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
  `
  
  btn.onmouseover = () => btn.style.background = "#3d613a"
  btn.onmouseout = () => btn.style.background = "#2d4a2b"

  btn.onclick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const input = document.querySelector('div[contenteditable="true"], textarea') as HTMLElement
    if (input) {
      const text = input instanceof HTMLTextAreaElement ? input.value : input.innerText
      const humanized = `${HUMANIZER_PROMPT}\n\nTEXT TO REWRITE:\n${text}`
      if (input instanceof HTMLTextAreaElement) {
        input.value = humanized
      } else {
        input.focus()
        document.execCommand("selectAll", false, null)
        document.execCommand("insertText", false, humanized)
      }
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
  }

  shadow.appendChild(btn)
  if (target.tagName === 'TEXTAREA') {
    target.parentElement?.insertBefore(root, target)
  } else {
    target.prepend(root)
  }
}

const observer = new MutationObserver(() => {
  injectHumanizer()
})

observer.observe(document.body, { childList: true, subtree: true })

// Initialize
injectHumanizer()
handleAutoPaste()
