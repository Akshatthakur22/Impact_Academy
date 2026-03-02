"""
Impact Academy — Batch Schemas
"""

from datetime import datetime

from pydantic import BaseModel


class BatchCreate(BaseModel):
    name: str
    branch_id: int
    coach_id: int | None = None
    schedule: str | None = None
    max_capacity: int = 30


class BatchUpdate(BaseModel):
    name: str | None = None
    branch_id: int | None = None
    coach_id: int | None = None
    schedule: str | None = None
    max_capacity: int | None = None
    is_active: bool | None = None


class BatchResponse(BaseModel):
    id: int
    branch_id: int
    name: str
    coach_id: int | None
    coach_name: str | None = None
    schedule: str | None
    max_capacity: int
    is_active: bool
    current_strength: int = 0
    created_at: datetime

    model_config = {"from_attributes": True}
