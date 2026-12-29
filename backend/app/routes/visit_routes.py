
import logging

from fastapi import APIRouter, HTTPException, status

from app.schemas.visit import VisitCreate, VisitResponse
from app.services.visit_service import (
    register_visit,
    list_today_visits,
    update_visit,
    delete_visit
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


@router.put(
    "/{visit_id}",
    response_model=dict
)
def update_visit_endpoint(visit_id: int, visit: VisitCreate):
    try:
        update_visit(visit_id, visit)

        return {
            "message": "Visit updated successfully."
        }

    except Exception:
        logger.exception("Failed to update visit.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while updating the visit."
        )

@router.delete(
    "/{visit_id}",
    response_model=dict
)
def delete_visit_endpoint(visit_id: int):
    try:
        delete_visit(visit_id)

        return {
            "message": "Visit deleted successfully."
        }

    except Exception:
        logger.exception("Failed to delete visit.")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while deleting the visit."
        )
