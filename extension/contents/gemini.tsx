import type { PlasmoCSConfig } from "plasmo"
import { Storage } from "@plasmohq/storage"

const storage = new Storage()

export const config: PlasmoCSConfig = {
  matches: ["https://gemini.google.com/*"],
  all_frames: true
}

const handleAutoPaste = async () => {
  const data = await storage.get("pendingAction") as any
  if (!data || data.target !== "gemini") return
  await storage.remove("pendingAction")

  const attemptPaste = () => {
    const input = document.querySelector('div[role="textbox"]') as HTMLElement
    if (input) {
        input.focus()
        const fullPrompt = `${data.prompt}\n\nTEXT:\n${data.text}`
        document.execCommand("selectAll", false, null)
        document.execCommand("insertText", false, fullPrompt)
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

handleAutoPaste()
