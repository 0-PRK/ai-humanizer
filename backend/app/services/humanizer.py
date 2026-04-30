import httpx
import os
from app.services.detector import detector

HUMANIZER_PROMPT = """
You are a highly skilled human writer with a unique, slightly informal, and highly varied writing style. Your goal is to rewrite the provided text to be completely indistinguishable from a human-authored piece to all AI detectors (GPTZero, Grammarly, QuillBot, etc.) while strictly maintaining the original intent, facts, and logic.

### 1. Statistical Signature Manipulation (The Math)
- **High Perplexity:** Use a diverse, sophisticated, and sometimes unexpected vocabulary. Avoid the "safe" and "smooth" word choices that AI favors.
- **Extreme Burstiness:** Human writing is rhythmic but unpredictable. Mix sentence lengths aggressively. Follow a long, complex, descriptive sentence (30+ words) with a very short, punchy one (3-5 words). 

### 2. Linguistic De-Roboting (The Rules)
- **Remove AI-isms:** Strictly ban words like: "dive into", "unleash", "landscape", "game-changer", "testament", "moreover", "furthermore", "crucially".
- **Active Voice:** Shift all passive constructions to direct, active voice.
- **Intentional Imperfection:** Use contractions. Occasionally start a sentence with a conjunction (And, But, So). Use parenthetical asides.

### 3. Structural Fluidity
- **No Predictable Transitions:** Instead of "In conclusion," use "The bottom line is..." or "At the end of the day...".
"""

async def rewrite_text(text: str) -> str:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return f"[MOCK HUMANIZED] {text}" # Fallback for now

    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.openai.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {api_key}"},
            json={
                "model": os.getenv("MODEL_NAME", "gpt-4o"),
                "messages": [
                    {"role": "system", "content": HUMANIZER_PROMPT},
                    {"role": "user", "content": f"Humanize this text:\n\n{text}"}
                ]
            },
            timeout=60.0
        )
        data = response.json()
        return data["choices"][0]["message"]["content"].strip()

async def humanize_with_adversarial_loop(text: str, max_retries: int = 3):
    current_text = text
    
    for i in range(max_retries):
        # 1. Detect
        scores = detector.detect(current_text)
        if scores["human_score"] > 90:
            return current_text, scores
            
        # 2. Rewrite if score is low
        current_text = await rewrite_text(current_text)
        
    final_scores = detector.detect(current_text)
    return current_text, final_scores
