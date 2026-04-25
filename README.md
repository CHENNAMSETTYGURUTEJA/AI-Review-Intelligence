# AI Review Intelligence Dashboard

AI-powered system to detect fake reviews and analyze product feedback with high precision.

## 🌟 Overview
The **AI Review Intelligence Dashboard** is a full-stack solution designed to help consumers and businesses distinguish between genuine user experiences and synthetic or paid spam. By leveraging Machine Learning (Logistic Regression) and Natural Language Processing, the system provides a "Trust Score" and detailed explanations for its predictions.

## 🚀 Features
- **Fake Review Detection**: Real-time classification of reviews using a trained ML model.
- **Trust Score**: Probability-based metric indicating the reliability of a review.
- **Product URL Analyzer**: Analyze multiple reviews directly from a product link (Scraping Simulation).
- **Pros & Cons Extraction**: Automated synthesis of product feedback.
- **Dashboard Analytics**: Comprehensive visualization of review trends and detection history.

## 🛠️ Tech Stack
- **Frontend**: React 19, Tailwind CSS, Recharts, Lucide React
- **Backend**: FastAPI (Python 3.11+), SQLite, SQLAlchemy
- **Machine Learning**: scikit-learn (Logistic Regression), joblib, pandas
- **Development**: Vite

## ⚙️ Setup Instructions

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the API server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure
```text
ai-review-intelligence-dashboard/
├── frontend/        # React + Tailwind UI
├── backend/         # FastAPI API & Database
├── ml_model/        # Model files, vectorizer & training script
├── README.md        # Documentation
└── .gitignore       # Git exclusion rules
```

## 🔮 Future Improvements
- **Real-time Scraping**: Integration with Amazon/Flipkart APIs for live review analysis.
- **Deep Learning**: Implementing Transformer-based models (BERT) for improved accuracy.
- **Chrome Extension**: Analyze reviews directly on shopping sites.

## 👤 Author
**Internship Project**  
*Developed with focus on AI transparency and data visualization.*
