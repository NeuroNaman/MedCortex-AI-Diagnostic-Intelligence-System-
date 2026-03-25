"""
Database Session
----------------
SQLite connection for Medibot memory.
"""

from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# --------------------------------------------------
# DATABASE PATH
# --------------------------------------------------

# Project root (FINAL INDUSTRY GRADE PROJECT)
BASE_DIR = Path(__file__).resolve().parents[2]

# Correct data directory (matches your screenshot)
DB_DIR = BASE_DIR / "data" / "medibot"

# Ensure directory exists
DB_DIR.mkdir(parents=True, exist_ok=True)

# Database file
DB_PATH = DB_DIR / "medibot_memory.db"

DATABASE_URL = f"sqlite:///{DB_PATH}"

# --------------------------------------------------
# SQLALCHEMY SETUP
# --------------------------------------------------

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    """
    FastAPI-compatible DB session generator.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
