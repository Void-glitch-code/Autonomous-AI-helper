
"""SQLAlchemy database engine and session management."""

from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.core.config import BACKEND_DIR


DATABASE_URL = None


def get_database_url() -> str:
    """Build the PostgreSQL connection URL from backend environment variables."""
    import os

    user = os.getenv("POSTGRES_USER", "pathway_user")
    password = os.getenv("PATHWAY_DB_PASSWORD")
    host = os.getenv("POSTGRES_HOST", "localhost")
    port = os.getenv("POSTGRES_PORT", "5433")
    database = os.getenv("POSTGRES_DB", "pathway")

    if not password:
        raise RuntimeError(
            "PATHWAY_DB_PASSWORD is not configured in backend/.env."
        )

    from sqlalchemy.engine import URL

    return URL.create(
        drivername="postgresql+psycopg",
        username=user,
        password=password,
        host=host,
        port=int(port),
        database=database,
    ).render_as_string(hide_password=False)


engine = create_engine(
    get_database_url(),
    pool_pre_ping=True,
    pool_size=5,
    max_overflow=10,
)

SessionLocal = sessionmaker(
    bind=engine,
    class_=Session,
    autoflush=False,
    autocommit=False,
)


class Base(DeclarativeBase):
    """Base class for SQLAlchemy models."""


def get_db() -> Generator[Session, None, None]:
    """Provide a database session and always close it afterward."""
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
