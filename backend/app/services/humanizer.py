import httpx
import os
import traceback
from app.services.detector import detector

DEFAULT_HUMANIZER_PROMPT = """
You are a highly skilled human writer with a unique, slightly informal, and highly varied writing style. Your goal is to rewrite the provided text to be completely indistinguishable from a human-authored piece to all AI detectors while strictly maintaining the original intent, facts, and logic.

### 1. Statistical Signature Manipulation
- **High Perplexity:** Use a diverse and sophisticated vocabulary.
- **Extreme Burstiness:** Mix sentence lengths aggressively.

### 2. Linguistic De-Roboting
- **Remove AI-isms:** Strictly ban: "dive into", "unleash", "landscape", "game-changer", "moreover".
- **Active Voice:** Use direct, active voice.
- **Intentional Imperfection:** Use contractions and conjunctions to start sentences.
"""

async def rewrite_text(text: str, custom_prompt: str = None, api_key: str = None) -> str:
    # 1. Prioritize API key from request, then .env
    actual_api_key = api_key or os.getenv("OPENAI_API_KEY")
    if not actual_api_key:
        raise ValueError("Missing OpenAI API Key. Set it in the extension settings or backend .env")

    # 2. Prioritize custom prompt from request, then default
    prompt = custom_prompt or DEFAULT_HUMANIZER_PROMPT

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {actual_api_key}"},
                json={
                    "model": os.getenv("MODEL_NAME", "gpt-4o"),
                    "messages": [
                        {"role": "system", "content": prompt},
                        {"role": "user", "content": f"Humanize this text:\n\n{text}"}
                    ]
                },
                timeout=60.0
            )
            
            # Check for HTTP errors
            if response.status_code != 200:
                error_data = response.json()
                error_msg = error_data.get("error", {}).get("message", "OpenAI API Error")
                raise Exception(f"OpenAI error ({response.status_code}): {error_msg}")

            data = response.json()
            return data["choices"][0]["message"]["content"].strip()
            
        except httpx.TimeoutException:
            raise Exception("OpenAI API call timed out. Try with a shorter text.")
        except Exception as e:
            print(f"Error in rewrite_text: {e}")
            raise

async def humanize_with_adversarial_loop(text: str, custom_prompt: str = None, api_key: str = None, max_retries: int = 2):
    current_text = text
    
    # 1. Initial Detection
    initial_scores = detector.detect(text)
    if initial_scores["human_score"] > 92:
        return text, initial_scores

    # 2. Adversarial Loop
    for i in range(max_retries):
        print(f"Humanizing iteration {i+1}...")
        try:
            current_text = await rewrite_text(current_text, custom_prompt, api_key)
            
            # 3. Detect and see if we've passed
            scores = detector.detect(current_text)
            print(f"Iteration {i+1} score: {scores['human_score']}%")
            
            if scores["human_score"] > 90:
                return current_text, scores
        except Exception as e:
            # If we fail halfway, return the best we have or re-raise if it's the first try
            if i == 0:
                raise
            break
            
    final_scores = detector.detect(current_text)
    return current_text, final_scores
