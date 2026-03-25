from typing import Optional, List
from pydantic import BaseModel, Field


class ErrorResponse(BaseModel):
    """
    Standard error response returned by the API.
    """
    code: str = Field(..., example="INVALID_INPUT")
    message: str = Field(..., example="Invalid symptoms provided")


class MetaInfo(BaseModel):
    """
    Metadata about the response.
    Useful for debugging, tracing, and future analytics.
    """
    model_name: Optional[str] = Field(
        None, example="RandomForestClassifier"
    )
    model_version: Optional[str] = Field(
        None, example="v1.0.0"
    )
    confidence: Optional[float] = Field(
        None, ge=0.0, le=1.0, example=0.87
    )
    warnings: Optional[List[str]] = Field(
        default_factory=list,
        example=["Low confidence due to limited symptoms"],
    )


class BaseAPIResponse(BaseModel):
    """
    Base API response every endpoint can extend.
    """
    success: bool = Field(..., example=True)
