from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class ReviewRequest(BaseModel):
    text: str

class ReviewResponse(BaseModel):
    text: str
    prediction: str
    trust_score: float
    explanation: str

class URLRequest(BaseModel):
    url: str

class AnalyzeResponse(BaseModel):
    total_reviews: int
    positive_count: int
    negative_count: int
    fake_count: int
    genuine_count: int
    overall_trust_score: float
    pros: List[str]
    cons: List[str]

class HistoryItem(BaseModel):
    id: int
    text: str
    prediction: str
    trust_score: float
    source: str
    created_at: datetime

    class Config:
        from_attributes = True

class DashboardStats(BaseModel):
    total_analyzed: int
    total_fake: int
    total_genuine: int
    average_trust_score: float
    history: List[HistoryItem]
