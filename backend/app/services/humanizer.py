import httpx
import os
from app.services.detector import detector

HUMANIZER_PROMPT = """
You are an expert human writer and editor. Your task is to rewrite the provided text so that it is indistinguishable from human-written content to AI detectors, while strictly preserving all original meanings, facts, and entities.

### Core Instructions:
1. **Burstiness:** Vary sentence lengths and structures significantly.
2. **Perplexity:** Use diverse and sophisticated vocabulary.
3. **Intentional Variance:** Introduce subtle rhythmic shifts.
4. **Preservation:** DO NOT hallucinate.
5. **Flow:** Ensure natural ebb and flow.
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
