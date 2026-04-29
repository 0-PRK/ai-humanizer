import type { PlasmoCSConfig } from "plasmo"
import { HUMANIZER_PROMPT } from "~core/prompts"

export const config: PlasmoCSConfig = {
  matches: ["https://gemini.google.com/*"]
}

const injectHumanizeButton = () => {
  const target = document.querySelector('.input-area-container .right-actions') // Approximate
  if (!target || document.getElementById("plasmo-humanize-btn")) return

  const btn = document.createElement("button")
  btn.id = "plasmo-humanize-btn"
  btn.innerText = "✨ Humanize"
  btn.style.cssText = `
    margin-right: 8px;
    padding: 6px 12px;
    background: #1a73e8;
    color: white;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border: none;
  `

  btn.onclick = async () => {
    const input = document.querySelector('div[role="textbox"]') as HTMLElement
    if (input) {
      const originalText = input.innerText
      input.focus()
      document.execCommand("selectAll", false, null)
      document.execCommand("insertText", false, `${HUMANIZER_PROMPT}\n\nTEXT TO REWRITE:\n${originalText}`)
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
  }

  target.prepend(btn)
}

const interval = setInterval(injectHumanizeButton, 1000)
window.addEventListener("unload", () => clearInterval(interval))
