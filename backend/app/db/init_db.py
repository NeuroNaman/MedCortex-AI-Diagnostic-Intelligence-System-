"""
DB Initializer
--------------
Creates all tables for Medibot memory.
Run once.
"""

from app.db.session import engine
from app.db.models import Base


def init_db():
    Base.metadata.create_all(bind=engine)
    print("✅ Medibot memory database initialized")


if __name__ == "__main__":
    init_db()
