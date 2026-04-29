# AI Humanizer - Full System Overview

## 🚀 How to Start the System

### 1. Backend (FastAPI)
1. Navigate to the `backend/` directory.
2. Activate the virtual environment: `venv\Scripts\activate` (Windows).
3. Copy `.env.example` to `.env` and add your `OPENAI_API_KEY`.
4. Start the server: `python -m app.main`
5. The backend will be available at `http://localhost:8000`.

### 2. Extension (Plasmo)
1. Navigate to the `extension/` directory.
2. Install dependencies: `npm install`
3. Start development mode: `npm run dev`
4. Load the `build/chrome-mv3-dev` folder into Chrome as an "unpacked extension".

## 🛠 Features Implemented
- **Pre-Generation Prompting:** Content scripts in ChatGPT, Claude, and Gemini to wrap prompts in adversarial system instructions.
- **Dual Processing Mode:**
    - **Web LLM (Free):** Uses the browser's active tab to rewrite text via injected prompts.
    - **Native Backend:** Sends text to the custom FastAPI backend for iterative adversarial rewriting.
- **10k Word Support:** Asynchronous chunking algorithm with overlap handling to maintain narrative flow in large documents.
- **AI Detector:** Integrated RoBERTa-based model (Hello-SimpleAI) to provide real-time "human-ness" scores.
- **Adversarial Loop:** The backend automatically rewrites text until it achieves a high human score.

## 📂 Project Structure
- `extension/`: React (TypeScript) + Plasmo framework for the browser UI and site integration.
- `backend/`: FastAPI (Python) for the custom rewriting engine and detector hosting.
- `.gemini/`: Project mandates and memory.

## 🔐 Security & Mandates
- All dependencies are installed locally.
- ShadowDOM used for UI injection to prevent site breakage.
- CORS enabled on the backend for secure extension communication.
