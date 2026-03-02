"""
Impact Academy — Branch Schemas
"""

from pydantic import BaseModel

class BranchResponse(BaseModel):
    id: int
    name: str
    address: str | None
    contact_number: str | None
    status: str

    model_config = {"from_attributes": True}
