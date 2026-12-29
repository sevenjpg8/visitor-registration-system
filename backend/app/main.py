
from fastapi import FastAPI
from app.database.connection import test_connection

app = FastAPI(
    title="Visitor Registration API",
    description="REST API for managing visitor registrations.",
    version="1.0.0"
)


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
        return {
            "status": "unhealthy",
            "database": "disconnected"
        }
