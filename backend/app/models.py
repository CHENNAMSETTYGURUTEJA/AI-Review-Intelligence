from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from .database import Base

class ReviewPrediction(Base):
    __tablename__ = "review_predictions"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, index=True)
    prediction = Column(String)  # "Fake" or "Genuine"
    trust_score = Column(Float)
    source = Column(String, default="manual") # "manual", "csv", "url"
    created_at = Column(DateTime(timezone=True), server_default=func.now())
