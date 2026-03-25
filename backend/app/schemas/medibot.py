

from typing import List
from pydantic import BaseModel, Field


# --------------------------------------------------
# REQUEST SCHEMA
# --------------------------------------------------

class MedibotChatRequest(BaseModel):
    """
    Input schema for Medibot chat API.

    NOTE:
    - Memory is ALWAYS enabled
    - Medical documents (RAG) are ALWAYS used
    - Frontend cannot disable these
    """

    session_id: str = Field(
        ...,
        description="Unique session identifier for conversation memory",
        example="user_123"
    )

    question: str = Field(
        ...,
        description="User medical question",
        example="What are the symptoms of dengue?"
    )


# --------------------------------------------------
# SOURCE SCHEMA
# --------------------------------------------------

class MedibotSource(BaseModel):
    """
    Source document reference.
    """

    source: str = Field(
        ...,
        description="Source document name",
        example="Current Essentials of Medicine.pdf"
    )


# --------------------------------------------------
# RESPONSE SCHEMA
# --------------------------------------------------

class MedibotChatResponse(BaseModel):
    """
    Output schema for Medibot response.
    """

    answer: str = Field(
        ...,
        description="Medibot generated answer"
    )

    sources: List[MedibotSource] = Field(
        default_factory=list,
        description="Source documents used to generate the answer"
    )

    model: str = Field(
        ...,
        description="LLM model used",
        example="llama-3.3-70b-versatile"
    )

    disclaimer: str = Field(
        ...,
        description="Medical disclaimer"
    )
