# AI Humanizer User Manual

Welcome to the **AI Humanizer**, a sophisticated tool designed to root out robotic patterns and nurture your AI-generated text into a natural, human-like state.

---

## 🌿 Core Features

### 1. Pre-Generation Prompt Injection
Injects optimized instructions into web-based AI tools *before* they generate, encouraging a more human narrative flow from the start.

### 2. Dual Processing Modes
*   **Web LLM (Free):** Leverages your active browser tab (ChatGPT, Claude, Gemini) to rewrite text using injected adversarial prompts.
*   **Native API:** Connects to a custom high-performance backend for deep adversarial loops and precise humanization.

### 3. High-Capacity Processing (10k Words)
*   **Full Canopy:** Processes small to medium documents in a single, cohesive pass.
*   **Sections:** Utilizes a sliding-window chunking algorithm with 20% overlap to handle documents up to 10,000 words without losing context.

### 4. Organic Vitality (AI Detector)
Real-time scanning using a RoBERTa-based model to evaluate the "human-ness" of your content.

---

## 🚀 Setup Instructions

### Backend (Adversarial Engine)
1.  Navigate to the `backend/` directory.
2.  Activate the environment: `venv\Scripts\activate` (Windows).
3.  Add your OpenAI API Key to `.env` (copy from `.env.example`).
4.  Launch the engine: `python -m app.main`.

### Browser Extension (Control Panel)
1.  Navigate to the `extension/` directory.
2.  Install dependencies: `npm install`.
3.  Build the extension: `npm run build`.
4.  In **Edge/Chrome**:
    *   Go to `edge://extensions` or `chrome://extensions`.
    *   Enable **Developer Mode**.
    *   Click **Load Unpacked**.
    *   Select the `extension/build/chrome-mv3-prod` folder.

---

## 🛠 How to Use

### On Web Platforms (ChatGPT, Claude, Gemini)
1.  Navigate to your preferred AI chat platform.
2.  Locate the injected **✨ Humanize** button near the message input area.
3.  Enter your text and click the button to wrap it in the humanization layer.

### Using the Extension Popup
1.  Click the **Humanizer** icon in your browser toolbar.
2.  **Mode of Growth:** Choose between *Web (Free)* or *Native API*.
3.  **Architecture:** Select *Full Canopy* for standard text or *Sections* for large 10k word documents.
4.  The **Organic Vitality** meter will display the human likelihood score once processed.

---

## 🌲 Troubleshooting

*   **Button not appearing:** Refresh the AI chat page. These platforms are dynamic and occasionally require a reload to re-inject the DOM elements.
*   **Native API Error:** Ensure your backend is running at `http://localhost:8000` and your API keys are valid.
*   **10k Word Limit:** For extremely large documents (>15k words), it is recommended to process in batches even when using the *Sections* strategy.

---

*Cycle 1.0.0 — Rooted in Security, Nurtured by Intelligence.*
