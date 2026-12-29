from app.repositories.visit_repository import (
    create_visit as repository_create_visit,
    get_visits as repository_get_visits,
    update_visit as repository_update_visit,
    delete_visit as repository_delete_visit
)

from app.schemas.visit import VisitCreate

def register_visit(visit: VisitCreate):
    repository_create_visit(visit)

def list_today_visits():
    return repository_get_visits()

def update_visit(visit_id: int, visit: VisitCreate):
    repository_update_visit(visit_id, visit)

def delete_visit(visit_id: int):
    repository_delete_visit(visit_id)
