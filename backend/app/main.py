import logging

from fastapi import FastAPI

from app.database.connection import test_connection
from app.routes.visit_routes import router as visit_router

logger = logging.getLogger(__name__)

app = FastAPI(
    title="Visitor Registration API",
    description="REST API for managing visitor registrations.",
    version="1.0.0"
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
