"""
Impact Academy — User Schemas
"""

from datetime import datetime

from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    password: str
    role_id: int


class UserUpdate(BaseModel):
    name: str | None = None
    email: EmailStr | None = None
    phone: str | None = None
    status: str | None = None


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: str | None
    role: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}
