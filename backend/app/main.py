from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
from app.services.detector import detector
from app.services.humanizer import humanize_with_adversarial_loop
import os
import traceback
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Humanizer Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=50000)

class HumanizeRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=50000)
    strategy: Optional[str] = "single"
    custom_prompt: Optional[str] = None
    api_key: Optional[str] = None

@app.get("/")
async def root():
    return {"status": "ok", "message": "AI Humanizer Backend is active"}

@app.post("/detect")
async def detect_text(request: TextRequest):
    try:
        return detector.detect(request.text)
    except Exception as e:
        print(f"DETECTION ERROR: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Detection failed: {str(e)}")

@app.post("/humanize")
async def humanize_text(request: HumanizeRequest):
    try:
        humanized, scores = await humanize_with_adversarial_loop(
            text=request.text,
            custom_prompt=request.custom_prompt,
            api_key=request.api_key
        )
        return {
            "original_text": request.text,
            "humanized_text": humanized,
            "scores": scores,
            "strategy": request.strategy
        }
    except Exception as e:
        print(f"HUMANIZE ERROR: {e}")
        traceback.print_exc()
        # Ensure we return a useful error message to the extension
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
