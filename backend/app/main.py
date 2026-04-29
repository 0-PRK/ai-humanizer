from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from app.services.detector import detector
from app.services.humanizer import humanize_with_adversarial_loop
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Humanizer Backend")

# Security: Add CORS middleware to restrict access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the extension ID
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=50000)

class HumanizeRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=50000)
    strategy: str = "single"

@app.get("/")
async def root():
    return {"status": "ok", "message": "AI Humanizer Backend is running"}

@app.post("/detect")
async def detect_text(request: TextRequest):
    try:
        return detector.detect(request.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/humanize")
async def humanize_text(request: HumanizeRequest):
    try:
        humanized, scores = await humanize_with_adversarial_loop(request.text)
        return {
            "original_text": request.text,
            "humanized_text": humanized,
            "scores": scores,
            "strategy": request.strategy
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
