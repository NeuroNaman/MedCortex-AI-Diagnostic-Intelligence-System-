from typing import List, Optional
from pydantic import BaseModel, Field, validator

from app.schemas.common import BaseAPIResponse, MetaInfo


# -----------------------------
# REQUEST SCHEMAS
# -----------------------------

class DiseasePredictionRequest(BaseModel):
    """
    Request payload for disease prediction.
    Accepts business-level symptom language.
    """
    symptoms: List[str] = Field(
        ...,
        min_items=1,
        example=["headache", "nausea", "fatigue"],
        description="List of symptoms reported by the patient",
    )

    @validator("symptoms")
    def validate_symptoms(cls, value: List[str]) -> List[str]:
        cleaned = [s.strip().lower() for s in value if s.strip()]
        if not cleaned:
            raise ValueError("At least one valid symptom must be provided")
        return cleaned


# -----------------------------
# RESPONSE SCHEMAS — PREDICTION
# -----------------------------

class DiseasePredictionResult(BaseModel):
    """
    Full prediction output (Streamlit parity).
    """
    disease: str = Field(
        ...,
        example="GERD",
        description="Predicted disease name",
    )
    description: Optional[str] = Field(
        None,
        example="A digestive disorder where stomach acid irritates the food pipe",
    )
    precautions: List[str] = Field(
        default_factory=list,
        example=["Avoid spicy food", "Eat smaller meals"],
    )
    medications: List[str] = Field(
        default_factory=list,
        example=["Antacids", "Proton pump inhibitors"],
    )
    diet: List[str] = Field(
        default_factory=list,
        example=["Low-fat diet", "High-fiber foods"],
    )
    workout: List[str] = Field(
        default_factory=list,
        example=["Walking", "Light yoga"],
    )


class DiseasePredictionResponse(BaseAPIResponse):
    """
    API response for disease prediction.
    """
    result: DiseasePredictionResult
    meta: Optional[MetaInfo] = None


# -----------------------------
# RESPONSE SCHEMAS — RECOMMENDATION
# -----------------------------

class DiseaseRecommendationResult(BaseModel):
    """
    Enriched disease information.
    """
    disease: str = Field(..., example="GERD")
    description: Optional[str] = Field(
        None,
        example="A digestive disorder where stomach acid irritates the food pipe",
    )
    precautions: List[str] = Field(default_factory=list)
    medications: List[str] = Field(default_factory=list)
    diet: List[str] = Field(default_factory=list)
    workout: List[str] = Field(default_factory=list)


class DiseaseRecommendationResponse(BaseAPIResponse):
    """
    API response for disease recommendations.
    """
    result: DiseaseRecommendationResult
