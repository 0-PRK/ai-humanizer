/**
 * Site Adapters for DOM Manipulation
 */

export interface SiteAdapter {
  name: string
  match: string[]
  selectors: {
    inputField: string
    sendButton: string
    messageContainer: string
  }
}

export const ADAPTERS: SiteAdapter[] = [
  {
    name: "ChatGPT",
    match: ["https://chatgpt.com/*"],
    selectors: {
      inputField: 'div[contenteditable="true"]',
      sendButton: 'button[data-testid="send-button"]',
      messageContainer: 'div[data-testid^="conversation-turn-"]'
    }
  },
  {
    name: "Claude",
    match: ["https://claude.ai/*"],
    selectors: {
      inputField: 'div[contenteditable="true"]',
      sendButton: 'button[aria-label="Send Message"]',
      messageContainer: 'div.font-claude'
    }
  },
  {
    name: "Gemini",
    match: ["https://gemini.google.com/*"],
    selectors: {
      inputField: 'div[role="textbox"]',
      sendButton: 'button[aria-label="Send message"]',
      messageContainer: 'message-content'
    }
  }
]
