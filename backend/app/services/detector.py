from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
import torch.nn.functional as F

class AIDetector:
    def __init__(self, model_name="Hello-SimpleAI/chatgpt-qa-detector-roberta"):
        self.tokenizer = AutoTokenizer.from_pretrained(model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(model_name)
        self.model.eval()

    def detect(self, text: str):
        inputs = self.tokenizer(text, return_tensors="pt", truncation=True, max_length=512)
        with torch.no_grad():
            outputs = self.model(**inputs)
            probs = F.softmax(outputs.logits, dim=-1)
            # The model usually has 0: Human, 1: AI (check model card to be sure)
            human_prob = probs[0][0].item()
            ai_prob = probs[0][1].item()
            
        return {
            "human_score": round(human_prob * 100, 2),
            "ai_score": round(ai_prob * 100, 2),
            "label": "Human" if human_prob > ai_prob else "AI"
        }

detector = AIDetector()
