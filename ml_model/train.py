import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os
import re

# Preprocessing function
def preprocess_text(text):
    text = str(text).lower()
    # Remove special characters and numbers
    text = re.sub(r'[^a-z\s]', '', text)
    # Simple tokenization and stopword removal (basic set)
    stopwords = {'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'in', 'it', 'its', 'of', 'on', 'that', 'to', 'was', 'were', 'will', 'with'}
    words = text.split()
    words = [w for w in words if w not in stopwords]
    return " ".join(words)

# Expanded dataset with more realistic patterns
data = [
    # Genuine Positive
    ("This product exceeded my expectations. The build quality is top-notch and it works perfectly.", 1),
    ("I've been using this for two weeks and I'm very happy with the purchase. Highly recommended!", 1),
    ("Great value for money. It's rare to find something this good at this price point.", 1),
    ("The customer service was excellent. They resolved my issue within hours. Five stars!", 1),
    ("Perfect fit for my needs. The instructions were clear and setup was a breeze.", 1),
    # Genuine Negative
    ("Disappointing. The item arrived broken and the plastic feels very cheap.", 1),
    ("Waste of money. It stopped working after just three days of normal use.", 1),
    ("Not as described. The color is completely different from the pictures shown.", 1),
    ("Terrible experience. Shipping took forever and the product is subpar.", 1),
    ("I wouldn't recommend this. There are much better alternatives available for less.", 1),
    # Fake Positive (Spammy/Over-the-top)
    ("BEST PRODUCT EVER!!! I LOVE IT SO MUCH!!! BUY NOW BUY NOW!!!", 0),
    ("Amazing! Amazing! Amazing! Best thing I ever bought in my entire life.", 0),
    ("I was skeptical at first but this changed my life. 10/10 perfect.", 0),
    ("WOW! Just WOW! This is a miracle product. Everyone should own one.", 0),
    ("Super fast shipping, super great quality, super amazing price. Love it!", 0),
    # Fake Negative (Competitor/Bot)
    ("DO NOT BUY THIS SCAM! TOTAL WASTE OF MONEY. FRAUDULENT SELLER.", 0),
    ("Absolute garbage. I hate it. Worst thing ever made. Stay away.", 0),
    ("Broken on arrival. Seller is a thief. Terrible quality. Scam alert.", 0),
    ("This product is a joke. It doesn't even turn on. Complete rip-off.", 0),
    ("Don't trust the positive reviews, they are all fake. This is terrible.", 0),
]

# Duplicate and shuffle to create a larger dataset
reviews = []
labels = []
for _ in range(25):
    for r, l in data:
        reviews.append(r)
        labels.append(l)

df = pd.DataFrame({'review': reviews, 'label': labels})

# Shuffle
df = df.sample(frac=1).reset_index(drop=True)

print(f"Dataset size: {len(df)}")

# Preprocess
print("Preprocessing text...")
df['clean_review'] = df['review'].apply(preprocess_text)

# Save for reference
df[['review', 'label']].to_csv("dataset.csv", index=False)
print("Saved dataset.csv")

# Split data
X_train, X_test, y_train, y_test = train_test_split(df['clean_review'], df['label'], test_size=0.2, random_state=42)

# Vectorization
print("Training vectorizer...")
vectorizer = TfidfVectorizer(max_features=5000)
X_train_vec = vectorizer.fit_transform(X_train)
X_test_vec = vectorizer.transform(X_test)

# Model Training
print("Training Logistic Regression model...")
model = LogisticRegression()
model.fit(X_train_vec, y_train)

# Evaluation
y_pred = model.predict(X_test_vec)
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy * 100:.2f}%")

# Save models
# Ensure the directory exists
os.makedirs('ml_model', exist_ok=True)
joblib.dump(vectorizer, os.path.join('ml_model', 'vectorizer.pkl'))
joblib.dump(model, os.path.join('ml_model', 'model.pkl'))
print("Saved vectorizer.pkl and model.pkl in ml_model/")

