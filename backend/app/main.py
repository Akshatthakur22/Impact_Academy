"""
Impact Academy — FastAPI Application Factory

This is the entry point. It:
1. Creates the FastAPI app with lifespan management
2. Configures CORS for the Next.js frontend
3. Registers all API routers under /api/v1
4. Adds a health check endpoint
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.database import engine
from app.api import (
    auth,
    attendance,
    payments,
    users,
    students,
    coaches,
    batches,
    analytics,
    notifications,
    branches,
    public,
    enrollments,
)

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application lifespan manager.
    - Startup: could seed data, warm caches
    - Shutdown: dispose the connection pool cleanly
    """
    # ── Startup ──
    print(f"🚀 {settings.APP_NAME} starting up...")
    yield
    # ── Shutdown ──
    print(f"🛑 {settings.APP_NAME} shutting down...")
    await engine.dispose()


# ── App Factory ──────────────────────────────────────────────────────
app = FastAPI(
    title=settings.APP_NAME,
    description="Fitness Academy Management System — RBAC, Attendance, Payments",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs" if settings.DEBUG else None,  # Disable Swagger in production
    redoc_url="/redoc" if settings.DEBUG else None,
)

# ── CORS ─────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ──────────────────────────────────────────────────────────
API_PREFIX = settings.API_V1_PREFIX

app.include_router(auth.router, prefix=API_PREFIX)
app.include_router(users.router, prefix=API_PREFIX)
app.include_router(students.router, prefix=API_PREFIX)
app.include_router(coaches.router, prefix=API_PREFIX)
app.include_router(batches.router, prefix=API_PREFIX)
app.include_router(attendance.router, prefix=API_PREFIX)
app.include_router(payments.router, prefix=API_PREFIX)
app.include_router(analytics.router, prefix=API_PREFIX)
app.include_router(notifications.router, prefix=API_PREFIX)
app.include_router(branches.router, prefix=API_PREFIX)
app.include_router(public.router, prefix=API_PREFIX)
app.include_router(enrollments.router, prefix=API_PREFIX)


# ── Health Check ─────────────────────────────────────────────────────
@app.get("/health", tags=["System"])
async def health_check():
    """Simple health check for load balancers and monitoring."""
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "version": "1.0.0",
    }


@app.get("/", tags=["System"])
async def root():
    """Root endpoint — redirect to docs."""
    return {
        "message": f"Welcome to {settings.APP_NAME} API",
        "docs": "/docs",
        "health": "/health",
    }
