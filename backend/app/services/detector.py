from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
import torch.nn.functional as F
import os

class AIDetector:
    def __init__(self, model_name=None):
        # Primary SOTA Model
        if model_name is None:
            model_name = os.getenv("DETECTOR_MODEL", "desklib/ai-text-detector-v1.01")
            
        print(f"Loading AI Detector model: {model_name}...")
        token = os.getenv("HF_TOKEN")
        
        try:
            self.tokenizer = AutoTokenizer.from_pretrained(model_name, token=token)
            # Fix for desklib: It was saved with 1 label (regression/sigmoid)
            # Setting ignore_mismatched_sizes=True allows it to load despite the prefix differences
            self.model = AutoModelForSequenceClassification.from_pretrained(
                model_name, 
                token=token,
                num_labels=1, # Fixes the 1 vs 2 mismatch
                ignore_mismatched_sizes=True # Fixes the UNEXPECTED/MISSING prefix errors
            )
        except Exception as e:
            print(f"Failed to load primary model due to: {e}")
            print("Switching to fallback stable model: dima806/ai-generated-essay-detection-distilbert")
            model_name = "dima806/ai-generated-essay-detection-distilbert"
            self.tokenizer = AutoTokenizer.from_pretrained(model_name)
            self.model = AutoModelForSequenceClassification.from_pretrained(model_name)

        self.model.eval()
        if torch.cuda.is_available():
            self.model.to("cuda")
            self.device = "cuda"
        else:
            self.device = "cpu"
            
        print(f"Model loaded successfully on {self.device}.")

    def detect(self, text: str):
        if not text.strip():
            return {"human_score": 0, "ai_score": 0, "label": "N/A"}
            
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, max_length=512).to(self.device)
        
        with torch.no_grad():
            outputs = self.model(**inputs)
            
            # If the model has 1 output (regression/sigmoid)
            if outputs.logits.shape[1] == 1:
                # Value is usually 0=Human, 1=AI or a probability score
                score = torch.sigmoid(outputs.logits).item()
                ai_prob = score
                human_prob = 1.0 - score
            else:
                # Standard softmax for multi-label
                probs = F.softmax(outputs.logits, dim=-1)
                # Map based on standard: 0=Human, 1=AI (common for detectors)
                human_prob = probs[0][0].item()
                ai_prob = probs[0][1].item()
            
        return {
            "human_score": round(human_prob * 100, 2),
            "ai_score": round(ai_prob * 100, 2),
            "label": "Human" if human_prob > ai_prob else "AI",
            "confidence": round(max(human_prob, ai_prob) * 100, 2)
        }

detector = AIDetector()
