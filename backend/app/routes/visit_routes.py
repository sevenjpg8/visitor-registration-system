
import logging

from fastapi import APIRouter, HTTPException, status

from app.schemas.visit import VisitCreate, VisitResponse
from app.services.visit_service import (
    register_visit,
    list_today_visits
)

logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/visits",
    tags=["Visits"]
)


@router.post(
    "",
    response_model=dict,
    status_code=status.HTTP_201_CREATED
)
def create_visit(visit: VisitCreate):
    try:
        register_visit(visit)

        return {
            "message": "Visit registered successfully."
        }

    except Exception:
        logger.exception("Failed to register visit.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while registering the visit."
        )


@router.get(
    "",
    response_model=list[VisitResponse]
)
def get_visits():
    try:
        return list_today_visits()

    except Exception:
        logger.exception("Failed to retrieve visits.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while retrieving visits."
        )
