from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
import torch.nn.functional as F
import os

class AIDetector:
    def __init__(self, model_name=None):
        # Default to a highly accurate model: SuperAnnotate/ai-detector-roberta-large
        # This model is specifically trained for SOTA AI detection
        if model_name is None:
            model_name = os.getenv("DETECTOR_MODEL", "SuperAnnotate/ai-detector-roberta-large")
            
        print(f"Loading AI Detector model: {model_name}...")
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_name)
        self.model.eval()
        if torch.cuda.is_available():
            self.model.to("cuda")
            self.device = "cuda"
        else:
            self.device = "cpu"
        print("Model loaded successfully.")

    def detect(self, text: str):
        # Truncate and split into 512-token chunks if text is long for more accurate scoring
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, max_length=512).to(self.device)
        
        with torch.no_grad():
            outputs = self.model(**inputs)
            # SuperAnnotate usually has: 0 = Human, 1 = AI
            probs = F.softmax(outputs.logits, dim=-1)
            
            human_prob = probs[0][0].item()
            ai_prob = probs[0][1].item()
            
        # Refine score display: Humans care about "how sure" we are.
        # If AI score is high, emphasize it.
        return {
            "human_score": round(human_prob * 100, 2),
            "ai_score": round(ai_prob * 100, 2),
            "label": "Human" if human_prob > ai_prob else "AI",
            "confidence": round(max(human_prob, ai_prob) * 100, 2)
        }

detector = AIDetector()
