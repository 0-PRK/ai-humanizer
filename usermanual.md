# AI Humanizer User Manual

Welcome to the **AI Humanizer**, a professional tool designed to transform machine-generated text into high-quality human-like prose while bypassing AI detection.

---

## 🛠 Core Features

### 1. Free Web Mode (No API Key Required)
Leverage free LLMs like **DeepSeek**, **ChatGPT**, **Claude**, and **Gemini** directly from the extension.
*   **How it works:** When you click "Cultivate" in the Workspace, the extension automatically copies your text (wrapped in our advanced prompt) and opens a new tab to your chosen LLM.
*   **Auto-Paste (Magic):** On **ChatGPT** and **DeepSeek**, the extension will automatically paste the prompt and click send for you.

### 2. High-Level Prompt Generator
Access specialized **Adversarial Seeds** (v2.0) that utilize statistical manipulation (Perplexity & Burstiness) to bypass strict detectors.

### 3. Humanize Workspace (Scratchpad)
A dedicated writing environment within the extension.
*   **Human Likelihood Score:** See real-time AI detection evaluation (requires backend).
*   **One-Click Humanization:** Instantly route your draft to a free web LLM or a paid API.

### 4. Integrated Web Buttons
The extension injects a **✨ Humanize** button directly into ChatGPT, Claude, and Gemini interfaces to simplify your workflow.

---

## 🚀 Installation & Setup

### 1. Browser Extension
1.  Navigate to the `extension/` directory.
2.  Run `npm install` and then `npm run build`.
3.  In **Edge/Chrome**, go to the extensions page (`edge://extensions`).
4.  Enable **Developer Mode** and click **Load Unpacked**.
5.  Select the `extension/build/chrome-mv3-prod` folder.

### 2. Backend Engine (Optional for AI Scoring)
1.  Navigate to the `backend/` directory.
2.  Activate the environment: `venv\Scripts\activate`.
3.  Run the server: `python -m app.main`.

---

## 📖 How to Use

### Using the Workspace (Recommended for Free Use)
1.  Open the extension and click the **Workspace (Pen icon)**.
2.  Ensure **Growth Mode** is set to **"Free Web LLMs"** in Settings.
3.  Select your **Target Habitat** (e.g., DeepSeek or ChatGPT).
4.  Paste your text and click **"Cultivate"**. 
5.  A new tab will open, and your humanized text will be generated for free.

### In AI Chat Interfaces
1.  Open ChatGPT, Claude, or Gemini.
2.  Type your request and click the injected **✨ Humanize** button.
3.  The text will be wrapped in adversarial instructions before sending.

---

## ⚙️ Settings
*   **LLM Engine Mode:** Switch between "Free Web LLMs" (No cost) and "Paid Native API" (Requires OpenAI key).
*   **OpenAI API Key:** Only required if using the "Paid Native API" mode.

---

*Version 1.0.6 — Nurtured by Intelligence, Rooted in Security.*
