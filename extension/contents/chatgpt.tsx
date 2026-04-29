import type { PlasmoCSConfig } from "plasmo"
import { HUMANIZER_PROMPT } from "~core/prompts"

export const config: PlasmoCSConfig = {
  matches: ["https://chatgpt.com/*"]
}

const injectHumanizeButton = () => {
  const target = document.querySelector('div[data-testid="composer-background"]')
  if (!target || document.getElementById("plasmo-humanize-btn")) return

  const btn = document.createElement("button")
  btn.id = "plasmo-humanize-btn"
  btn.innerText = "✨ Humanize"
  btn.style.cssText = `
    margin-right: 8px;
    padding: 6px 12px;
    background: #10a37f;
    color: white;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: background 0.2s;
  `
  btn.onmouseover = () => btn.style.background = "#1a7f64"
  btn.onmouseout = () => btn.style.background = "#10a37f"

  btn.onclick = async () => {
    const input = document.querySelector('div[contenteditable="true"]') as HTMLElement
    if (input) {
      const originalText = input.innerText
      input.focus()
      // Simple wrapper injection for now
      document.execCommand("selectAll", false, null)
      document.execCommand("insertText", false, `${HUMANIZER_PROMPT}\n\nTEXT TO REWRITE:\n${originalText}`)
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
  }

  target.prepend(btn)
}

// Poll for the element since ChatGPT is a dynamic SPA
const interval = setInterval(injectHumanizeButton, 1000)

// Clean up if needed
window.addEventListener("unload", () => clearInterval(interval))
