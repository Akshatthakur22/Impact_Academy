"""
Impact Academy — Analytics Schemas
"""

from pydantic import BaseModel


class AttendanceAnalytics(BaseModel):
    total_sessions: int
    average_attendance_rate: float
    batch_wise: list[dict]  # [{batch_name, rate}]


class RevenueAnalytics(BaseModel):
    total_revenue: float
    monthly_breakdown: list[dict]  # [{month, amount}]
    plan_distribution: list[dict]  # [{plan, count, revenue}]


class CoachPerformance(BaseModel):
    coach_id: int
    coach_name: str
    total_batches: int
    total_students: int
    average_attendance_rate: float


class DashboardSummary(BaseModel):
    """Admin dashboard overview."""
    total_students: int
    active_students: int
    expired_students: int
    total_coaches: int
    total_batches: int
    total_revenue: float
    this_month_revenue: float
    average_attendance_rate: float
