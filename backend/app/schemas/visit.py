
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator


VisitReason = Literal[
    "Apertura de cuenta",
    "Reclamo",
    "Asesoría",
    "Consulta"
]


class VisitCreate(BaseModel):
    full_name: str = Field(min_length=1, max_length=150)
    document_number: str = Field(min_length=1, max_length=20)
    visit_reason: VisitReason

    @field_validator("full_name", "document_number")
    @classmethod
    def validate_required_text(cls, value: str) -> str:
        value = value.strip()

        if not value:
            raise ValueError("This field cannot be empty.")

        return value

    @field_validator("full_name")
    @classmethod
    def validate_full_name(cls, value: str) -> str:
        import re

        pattern = r"^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$"

        if not re.fullmatch(pattern, value):
            raise ValueError(
                "The name can only contain letters, spaces, hyphens and apostrophes."
            )

        return value

    @field_validator("document_number")
    @classmethod
    def validate_document_number(cls, value: str) -> str:
        import re

        if not re.fullmatch(r"[A-Za-z0-9]+", value):
            raise ValueError(
                "The document number can only contain letters and numbers."
            )

        return value


class VisitResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    full_name: str
    document_number: str
    visit_reason: str
    created_at: datetime
