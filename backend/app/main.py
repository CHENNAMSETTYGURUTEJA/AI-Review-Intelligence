from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import reviews, dashboard
import os

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Review Intelligence API",
    description="API for detecting fake reviews and analyzing sentiment",
    version="1.0.0"
)

# CORS
origins = [
    "http://localhost:5173",  # Vite default
    "http://localhost:3000",
    "*" # For deployment
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(reviews.router, prefix="/api", tags=["reviews"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["dashboard"])

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Review Intelligence API"}
