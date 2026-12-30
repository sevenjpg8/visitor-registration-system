
import logging
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import test_connection
from app.routes.visit_routes import router as visit_router

logger = logging.getLogger(__name__)

app = FastAPI(
    title="Visitor Registration API",
    description="REST API for managing visitor registrations.",
    version="1.0.0"
)

frontend_url = os.getenv("FRONTEND_URL", "")

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

if frontend_url:
    allowed_origins.extend(
        origin.strip()
        for origin in frontend_url.split(",")
        if origin.strip()
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(visit_router)


@app.get("/")
def root():
    return {
        "message": "Visitor Registration API is running."
    }


@app.get("/health")
def health_check():
    try:
        test_connection()

        return {
            "status": "healthy",
            "database": "connected"
        }

    except Exception:
        logger.exception("Database health test failed.")
        return {
            "status": "unhealthy",
            "database": "disconnected"
        }
