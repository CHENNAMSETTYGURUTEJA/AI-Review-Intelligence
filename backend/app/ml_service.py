import joblib
import os
import re

# Resolve absolute paths to models
BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MODEL_PATH = os.path.join(BASE_DIR, 'ml_model', 'model.pkl')
VECTORIZER_PATH = os.path.join(BASE_DIR, 'ml_model', 'vectorizer.pkl')

# Global variables for model and vectorizer
model = None
vectorizer = None

def load_models():
    global model, vectorizer
    try:
        if not os.path.exists(MODEL_PATH) or not os.path.exists(VECTORIZER_PATH):
            raise FileNotFoundError(f"Model or vectorizer file not found at {MODEL_PATH} or {VECTORIZER_PATH}")
        
        model = joblib.load(MODEL_PATH)
        vectorizer = joblib.load(VECTORIZER_PATH)
        print("Models loaded successfully.")
    except Exception as e:
        print(f"CRITICAL: Error loading models: {e}")
        # Re-raise to ensure the application knows it failed to load
        raise RuntimeError("Model failed to load. Please check backend.") from e

# Load models at module level
load_models()

def preprocess_text(text: str) -> str:
    # Match the preprocessing in train.py
    text = str(text).lower()
    text = re.sub(r'[^a-z\s]', '', text)
    stopwords = {'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'in', 'it', 'its', 'of', 'on', 'that', 'to', 'was', 'were', 'will', 'with'}
    words = text.split()
    words = [w for w in words if w not in stopwords]
    return " ".join(words)

def predict_review(text: str):
    if model is None or vectorizer is None:
        raise RuntimeError("Model failed to load. Please check backend.")

    # 1. Preprocess
    processed = preprocess_text(text)
    
    # 2. Vectorize
    vector = vectorizer.transform([processed])
    
    # 3. Predict
    prediction_val = model.predict(vector)[0]
    probabilities = model.predict_proba(vector)[0]
    
    # 4. Calculate Trust Score
    trust_score = max(probabilities) * 100
    
    # 5. Generate Explanation based on specific rules
    explanation = "Language patterns appear typical" # Default
    
    # Clean text for rule checking
    clean_words = re.sub(r'[^a-z\s]', '', text.lower()).split()
    unique_words = set(clean_words)
    
    # Rule 1: Very short -> "Insufficient detail"
    if len(clean_words) < 5:
        explanation = "Insufficient detail"
    # Rule 2: Repeated words -> "Repetitive language detected"
    elif len(clean_words) > 10 and len(unique_words) < len(clean_words) * 0.5:
        explanation = "Repetitive language detected"
    # Rule 3: Too many positive words -> "Excessive positive sentiment"
    else:
        positive_keywords = ['amazing', 'perfect', 'best', 'excellent', 'love', 'miracle', 'wow', 'incredible', 'great', 'super']
        pos_count = sum(1 for word in clean_words if word in positive_keywords)
        if pos_count >= 3:
            explanation = "Excessive positive sentiment"


    return {
        "prediction": "Genuine" if prediction_val == 1 else "Fake",
        "trust_score": round(float(trust_score), 2),
        "explanation": explanation
    }

def analyze_sentiment(text: str) -> str:
    # Keep a simple sentiment analyzer for pros/cons extraction
    positive_words = ['good', 'great', 'excellent', 'amazing', 'perfect', 'love', 'best', 'solid', 'nice', 'helpful', 'fast']
    negative_words = ['bad', 'terrible', 'awful', 'worst', 'poor', 'broke', 'waste', 'scam', 'damaged', 'cheap', 'disappointed', 'slow']
    
    cleaned = text.lower()
    pos_count = sum(1 for word in positive_words if word in cleaned)
    neg_count = sum(1 for word in negative_words if word in cleaned)
    
    if pos_count > neg_count:
        return 'positive'
    elif neg_count > pos_count:
        return 'negative'
    return 'neutral'

