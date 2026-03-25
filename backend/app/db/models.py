"""
Database Models
---------------
SQLAlchemy tables for Medibot memory.
"""

from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

# 🔧 UPDATED IMPORT (app/ structure)
from app.db.session import Base


class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True, nullable=False)
    role = Column(String, nullable=False)  # user / assistant
    message = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class MedicalMemory(Base):
    __tablename__ = "medical_memory"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True, nullable=False)

    symptoms = Column(Text)
    conditions = Column(Text)
    risk_flags = Column(Text)

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )
