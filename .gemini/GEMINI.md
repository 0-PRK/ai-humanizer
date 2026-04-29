# Humanizer Project Memory

## High-Level Mandates
- **Always** use `ShadowDOM` when injecting UI elements into host pages (ChatGPT, Claude, Gemini) to prevent style bleeding and website CSS interference.
- **Never** hardcode DOM selectors. Use a modular adapter pattern where selectors are centralized and easy to update.
- **Always** sanitize user input before sending it to LLMs or backends.
- **Security First:** Never store API keys in plain text in `localStorage`. Use `chrome.storage.local` with proper encryption or use a proxy backend.
- **Local Dependencies:** **ALWAYS** install npm packages locally in this directory. **NEVER** install anything globally in the user's system. Ensure all dependencies are tracked in `package.json`.
- **Performance:** For 10k word processing, always use asynchronous chunking to prevent blocking the extension's UI thread.

## Architectural Constraints
- **Framework:** Plasmo (React + TypeScript).
- **Backend:** FastAPI (Python).
- **Styling:** Tailwind CSS.
- **Communication:** Manifest V3 message passing between background, popup, and content scripts.

## Quality Standards
- Every phase must pass a sub-agent QA review.
- Security audits must be performed after every phase.
- Commit locally only after successful verification.
