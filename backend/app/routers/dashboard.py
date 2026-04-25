from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..database import get_db
from ..models import ReviewPrediction
from ..schemas import DashboardStats

router = APIRouter()

@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    total = db.query(ReviewPrediction).count()
    fake = db.query(ReviewPrediction).filter(ReviewPrediction.prediction == "Fake").count()
    genuine = db.query(ReviewPrediction).filter(ReviewPrediction.prediction == "Genuine").count()
    
    avg_trust = db.query(func.avg(ReviewPrediction.trust_score)).scalar() or 0.0
    
    history = db.query(ReviewPrediction).order_by(ReviewPrediction.created_at.desc()).limit(10).all()
    
    return DashboardStats(
        total_analyzed=total,
        total_fake=fake,
        total_genuine=genuine,
        average_trust_score=round(avg_trust, 2),
        history=history
    )
