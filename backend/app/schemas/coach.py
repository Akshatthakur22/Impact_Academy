"""
Impact Academy — Coach Schemas
"""

from datetime import date, datetime

from pydantic import BaseModel


class CoachCreate(BaseModel):
    user_id: int
    home_branch_id: int
    specialization: str | None = None
    joining_date: date | None = None


class CoachUpdate(BaseModel):
    specialization: str | None = None
    home_branch_id: int | None = None
    status: str | None = None


class CoachResponse(BaseModel):
    id: int
    home_branch_id: int
    user_id: int
    user_name: str | None = None
    user_email: str | None = None
    specialization: str | None
    joining_date: date | None
    status: str
    batch_count: int = 0

    model_config = {"from_attributes": True}
