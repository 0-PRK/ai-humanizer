from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
import torch.nn.functional as F
import os

class AIDetector:
    def __init__(self, model_name=None):
        # desklib/ai-text-detector-v1.01 is highly accurate, non-gated, and ranks top in benchmarks.
        # It handles adversarial humanized text much better than standard Roberta.
        if model_name is None:
            model_name = os.getenv("DETECTOR_MODEL", "desklib/ai-text-detector-v1.01")
            
        print(f"Loading AI Detector model: {model_name}...")
        
        # Use token if provided in .env for gated models, but desklib is public.
        token = os.getenv("HF_TOKEN")
        
        self.tokenizer = AutoTokenizer.from_pretrained(model_name, token=token)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_name, token=token)
        self.model.eval()
        
        if torch.cuda.is_available():
            self.model.to("cuda")
            self.device = "cuda"
        else:
            self.device = "cpu"
            
        print(f"Model loaded successfully on {self.device}.")

    def detect(self, text: str):
        # Truncate to 512 tokens (standard for BERT/DeBERTa)
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, max_length=512).to(self.device)
        
        with torch.no_grad():
            outputs = self.model(**inputs)
            probs = F.softmax(outputs.logits, dim=-1)
            
            # Map labels dynamically based on model config
            # Standard mapping: 0=Human, 1=AI (but we verify)
            label_map = self.model.config.id2label
            scores = {}
            for idx, label in label_map.items():
                # Normalize label name to 'human' or 'ai'
                clean_label = label.lower()
                if 'human' in clean_label or 'student' in clean_label:
                    scores['human_score'] = round(probs[0][idx].item() * 100, 2)
                elif 'ai' in clean_label or 'generated' in clean_label or 'machine' in clean_label:
                    scores['ai_score'] = round(probs[0][idx].item() * 100, 2)
            
            # Fallback if mapping is weird
            if 'human_score' not in scores:
                scores['human_score'] = round(probs[0][0].item() * 100, 2)
                scores['ai_score'] = round(probs[0][1].item() * 100, 2)
            
        return {
            **scores,
            "label": "Human" if scores['human_score'] > scores['ai_score'] else "AI",
            "confidence": round(max(probs[0]).item() * 100, 2)
        }

detector = AIDetector()
