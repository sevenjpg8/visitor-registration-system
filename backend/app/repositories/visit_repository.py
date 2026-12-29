
from sqlalchemy import text

from app.database.connection import engine
from app.schemas.visit import VisitCreate


def create_visit(visit: VisitCreate):
    with engine.begin() as connection:
        result = connection.execute(
            text("""
                CALL sp_create_visit(
                    :full_name,
                    :document_number,
                    :visit_reason
                )
            """),
            {
                "full_name": visit.full_name,
                "document_number": visit.document_number,
                "visit_reason": visit.visit_reason
            }
        )

        result.close()


def get_visits():
    with engine.connect() as connection:
        result = connection.execute(
            text("CALL sp_get_visits()")
        )

        try:
            visits = result.mappings().all()
            return [dict(visit) for visit in visits]

        finally:
            result.close()
            

def update_visit(visit_id: int, visit: VisitCreate):
    with engine.begin() as connection:
        result = connection.execute(
            text("""
                CALL sp_update_visit(
                    :visit_id,
                    :full_name,
                    :document_number,
                    :visit_reason
                )
            """),
            {
                "visit_id": visit_id,
                "full_name": visit.full_name,
                "document_number": visit.document_number,
                "visit_reason": visit.visit_reason
            }
        )

        result.close()

def delete_visit(visit_id: int):
    with engine.begin() as connection:
        result = connection.execute(
            text("""
                CALL sp_delete_visit(:visit_id)
            """),
            {
                "visit_id": visit_id
            }
        )

        result.close()
