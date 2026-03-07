"""
Impact Academy — Auth Schemas
"""

from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    identifier: str
    password: str


class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    password: str
    role: str  # "admin", "coach", "parent"

    # Coach-specific (optional)
    home_branch_id: int | None = None
    specialization: str | None = None


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: "UserBrief"


class UserBrief(BaseModel):
    """Minimal user info returned with tokens."""
    id: int
    system_id: str | None = None
    name: str
    email: str
    role: str

    model_config = {"from_attributes": True}


class RefreshRequest(BaseModel):
    refresh_token: str


class PasswordChangeRequest(BaseModel):
    current_password: str
    new_password: str
