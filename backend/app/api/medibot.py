"""
Medibot API
-----------
FastAPI router for Medibot
with persistent SQLite memory.
"""

import logging
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.schemas.medibot import (
    MedibotChatRequest,
    MedibotChatResponse
)
from app.db.session import get_db
from app.services.medibot_service import MedibotService

logger = logging.getLogger("medibot-api")

# --------------------------------------------------
# ROUTER
# --------------------------------------------------

router = APIRouter(
    prefix="/medibot",
    tags=["Medibot"]
)

# --------------------------------------------------
# CHAT ENDPOINT
# --------------------------------------------------

@router.post(
    "/chat",
    response_model=MedibotChatResponse,
    summary="Chat with Medibot",
    description="Ask medical questions using RAG + persistent memory"
)
def chat_with_medibot(
    request: MedibotChatRequest,
    db: Session = Depends(get_db)
):
    try:
        return MedibotService.chat(
            db=db,
            session_id=request.session_id,
            question=request.question
        )

    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    except Exception:
        logger.exception("Medibot API failed")
        raise HTTPException(
            status_code=500,
            detail="Medibot service failed"
        )

# --------------------------------------------------
# RESET ENDPOINT
# --------------------------------------------------

@router.post(
    "/reset/{session_id}",
    summary="Reset Medibot memory for a session"
)
def reset_medibot_session(
    session_id: str,
    db: Session = Depends(get_db)
):
    try:
        MedibotService.reset_memory(
            db=db,
            session_id=session_id
        )

        return {
            "status": "success",
            "session_id": session_id,
            "message": "Medibot memory reset successfully"
        }

    except Exception:
        logger.exception("Failed to reset Medibot memory")
        raise HTTPException(
            status_code=500,
            detail="Failed to reset Medibot memory"
        )
