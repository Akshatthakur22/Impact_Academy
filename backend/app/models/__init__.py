"""
Impact Academy — ORM Models Package
Imports all models so Alembic and the app can discover them.
"""

from app.models.user import User, Role
from app.models.coach import Coach
from app.models.parent import Parent
from app.models.student import Student
from app.models.batch import Batch, BatchStudent
from app.models.attendance import Attendance
from app.models.payment import Payment
from app.models.notification import Notification
from app.models.branch import Branch
from app.models.program import Program
from app.models.achievement import Achievement
from app.models.enrollment_request import EnrollmentRequest

__all__ = [
    "User",
    "Role",
    "Coach",
    "Parent",
    "Student",
    "Batch",
    "BatchStudent",
    "Attendance",
    "Payment",
    "Notification",
    "Branch",
    "Program",
    "Achievement",
    "EnrollmentRequest",
]

