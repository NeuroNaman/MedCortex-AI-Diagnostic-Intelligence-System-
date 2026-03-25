"""
Create Memory for LLM
---------------------
Writes conversation and medical context into SQLite.

This is REAL memory.
"""

import json
import logging
from sqlalchemy.orm import Session

# 🔧 FIXED IMPORT (app/ structure)
from app.db.models import ChatHistory, MedicalMemory

logger = logging.getLogger("medibot-memory-writer")


class MemoryWriter:
    def __init__(self, db: Session, session_id: str):
        self.db = db
        self.session_id = session_id

    # --------------------------------------------------
    # CHAT HISTORY
    # --------------------------------------------------

    def save_chat(self, user_message: str, assistant_message: str):
        """
        Save user + assistant messages.
        """

        self.db.add(
            ChatHistory(
                session_id=self.session_id,
                role="user",
                message=user_message
            )
        )

        self.db.add(
            ChatHistory(
                session_id=self.session_id,
                role="assistant",
                message=assistant_message
            )
        )

        self.db.commit()
        logger.info("Chat history saved")

    # --------------------------------------------------
    # MEDICAL MEMORY (STRUCTURED)
    # --------------------------------------------------

    def save_medical_context(
        self,
        symptoms: list[str] | None = None,
        conditions: list[str] | None = None,
        risk_flags: dict | None = None
    ):
        """
        Save structured medical memory.
        """

        record = (
            self.db.query(MedicalMemory)
            .filter(MedicalMemory.session_id == self.session_id)
            .first()
        )

        if record:
            record.symptoms = json.dumps(symptoms or [])
            record.conditions = json.dumps(conditions or [])
            record.risk_flags = json.dumps(risk_flags or {})
        else:
            self.db.add(
                MedicalMemory(
                    session_id=self.session_id,
                    symptoms=json.dumps(symptoms or []),
                    conditions=json.dumps(conditions or []),
                    risk_flags=json.dumps(risk_flags or {})
                )
            )

        self.db.commit()
        logger.info("Medical memory saved")

    # --------------------------------------------------
    # 🔥 RESET MEMORY (CRITICAL)
    # --------------------------------------------------

    def reset_memory(self):
        """
        Completely reset memory for this session.
        """

        # Delete chat history
        self.db.query(ChatHistory).filter(
            ChatHistory.session_id == self.session_id
        ).delete()

        # Delete structured medical memory
        self.db.query(MedicalMemory).filter(
            MedicalMemory.session_id == self.session_id
        ).delete()

        self.db.commit()
        logger.info("Memory reset completed")
