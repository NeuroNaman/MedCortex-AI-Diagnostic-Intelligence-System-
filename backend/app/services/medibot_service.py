"""
Medibot Service
---------------
Thin service layer for Medibot.

Responsibilities:
- Orchestrate memory + engine
- NO LLM logic
- NO FAISS logic
- NO prompt logic
"""

from typing import Dict, Any
from sqlalchemy.orm import Session

from app.ml.medibot.connect_memory_with_llm import medibot_answer
from app.ml.medibot.create_memory_for_llm import MemoryWriter


class MedibotService:
    """
    Industry-grade Medibot service wrapper.
    """

    @staticmethod
    def chat(
        *,
        db: Session,
        session_id: str,
        question: str
    ) -> Dict[str, Any]:
        if not question or not question.strip():
            raise ValueError("Question cannot be empty")

        # ----------------------------------
        # 1. Run Medibot engine
        # ----------------------------------

        response = medibot_answer(
            db=db,
            session_id=session_id,
            question=question
        )

        # ----------------------------------
        # 2. Persist memory (CRITICAL)
        # ----------------------------------

        memory = MemoryWriter(db=db, session_id=session_id)
        memory.save_chat(
            user_message=question,
            assistant_message=response["answer"]
        )

        # (Optional future hook)
        # memory.save_medical_context(...)

        return response

    @staticmethod
    def reset_memory(
        *,
        db: Session,
        session_id: str
    ) -> None:
        """
        Reset all Medibot memory for a session.
        """

        memory = MemoryWriter(db=db, session_id=session_id)
        memory.reset_memory()
