from pydantic import BaseModel
from datetime import date


class InteractionCreate(BaseModel):
    hcp_id: int
    interaction_type: str
    interaction_date: date
    notes: str | None = None


class InteractionResponse(BaseModel):
    id: int
    hcp_id: int
    interaction_type: str
    interaction_date: date
    notes: str | None = None

    class Config:
        from_attributes = True