from app.repositories.visit_repository import (
    create_visit as repository_create_visit,
    get_visits as repository_get_visits
)

from app.schemas.visit import VisitCreate

def register_visit(visit: VisitCreate):
    repository_create_visit(visit)


def list_today_visits():
    return repository_get_visits()
