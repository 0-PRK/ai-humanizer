import type { PlasmoCSConfig } from "plasmo"
import { HUMANIZER_PROMPT } from "~core/prompts"

export const config: PlasmoCSConfig = {
  matches: ["https://claude.ai/*"]
}

const injectHumanizeButton = () => {
  const target = document.querySelector('div.flex.items-end.gap-2') // Approximate selector for Claude's input row
  if (!target || document.getElementById("plasmo-humanize-btn")) return

  const btn = document.createElement("button")
  btn.id = "plasmo-humanize-btn"
  btn.innerText = "✨ Humanize"
  btn.style.cssText = `
    margin-right: 8px;
    padding: 6px 12px;
    background: #d97706;
    color: white;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    transition: opacity 0.2s;
  `
  btn.onmouseover = () => btn.style.opacity = "0.8"
  btn.onmouseout = () => btn.style.opacity = "1"

  btn.onclick = async () => {
    const input = document.querySelector('div[contenteditable="true"]') as HTMLElement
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
