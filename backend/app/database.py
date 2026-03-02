"""
Impact Academy — Database Engine & Session Management
Async SQLAlchemy with connection pooling for PostgreSQL.
"""

from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from app.config import get_settings

settings = get_settings()

# ── Async Engine ────────────────────────────────────────────────────
# pool_size=20: up to 20 persistent connections
# max_overflow=10: up to 10 additional connections under burst load
# pool_recycle=3600: recycle connections after 1 hour (prevents stale connections)
engine = create_async_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,
    pool_size=20,
    max_overflow=10,
    pool_recycle=3600,
    pool_pre_ping=True,  # Verify connection health before use
)

# ── Session Factory ─────────────────────────────────────────────────
async_session_factory = async_sessionmaker(
    engine,
    class_=AsyncSession,
    expire_on_commit=False,  # Keep loaded attributes accessible after commit
)


# ── Base Model ──────────────────────────────────────────────────────
class Base(DeclarativeBase):
    """Base class for all ORM models."""
    pass


# ── Dependency ──────────────────────────────────────────────────────
async def get_db() -> AsyncSession:
    """
    FastAPI dependency that provides a database session.
    Automatically commits on success, rolls back on exception,
    and closes the session when done.
    """
    async with async_session_factory() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise
        finally:
            await session.close()
