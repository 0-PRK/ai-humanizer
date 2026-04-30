# AI Humanizer User Manual

Welcome to the **AI Humanizer**, a professional tool designed to transform machine-generated text into high-quality human-like prose while bypassing AI detection.

---

## 🛠 Core Features

### 1. High-Level Prompt Generator
Access a specialized **Adversarial Seed** (v2.0) that utilizes **Statistical Signature Manipulation** (Perplexity & Burstiness) and **Linguistic De-Roboting** to bypass even strict detectors like GPTZero and Grammarly.

### 2. Scratchpad Editor
A dedicated writing environment within the extension.
*   **Enhanced Vitality Index:** Now powered by a **RoBERTa-large SOTA** model for high-accuracy AI detection.
*   **One-Click Humanization:** Instantly rewrite your text to improve its human score using adversarial loops.

### 3. Integrated Web Buttons
The extension automatically injects a **✨ Humanize** button into popular AI platforms (ChatGPT, Claude, and Gemini) to simplify your workflow.

---

## 🚀 Installation & Setup

### 1. Backend Engine (Optional)
1.  Navigate to the `backend/` directory.
2.  Activate the environment: `venv\Scripts\activate`.
3.  Add your OpenAI API Key to `.env`.
4.  Run the server: `python -m app.main`.

### 2. Browser Extension
1.  Navigate to the `extension/` directory.
2.  Run `npm install` and then `npm run build`.
3.  In **Edge/Chrome**, go to the extensions page (`edge://extensions`).
4.  Enable **Developer Mode** and click **Load Unpacked**.
5.  Select the `extension/build/chrome-mv3-prod` folder.

---

## 📖 How to Use

### In AI Chat Interfaces
1.  Open ChatGPT, Claude, or Gemini.
2.  Type your request.
3.  Click the injected **✨ Humanize** button to wrap your text in adversarial instructions before sending.

### In the Extension Popup
1.  Click the **Humanizer** icon in your browser toolbar.
2.  **Editor (Pen Icon):** Paste text to evaluate its "Human %" and rewrite it instantly.
3.  **Prompt Writer (Wand Icon):** Copy the high-level adversarial instructions to use manually in any LLM.
4.  **Settings (Gear Icon):** Configure your OpenAI API keys and backend URL for advanced processing.

---

## ⚙️ Settings
*   **OpenAI API Key:** Required for the "Native API" and "Humanize" button in the editor.
*   **Backend URL:** The local or remote address of your custom adversarial engine (default: `localhost:8000`).

---

*Version 1.0.4 — Secure, Professional, and Accurate.*
