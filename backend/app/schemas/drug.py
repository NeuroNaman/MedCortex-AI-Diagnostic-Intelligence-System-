from typing import List, Optional
from pydantic import BaseModel, Field


class DrugRecommendationRequest(BaseModel):
    """
    Input schema for drug recommendation
    """
    medicine_name: str = Field(
        ...,
        description="Name of the medicine for which alternatives are requested",
        example="Paracetamol"
    )


class DrugRecommendationResponse(BaseModel):
    """
    Output schema for drug recommendation
    """
    input_medicine: str = Field(
        ...,
        description="Medicine provided as input"
    )

    description: Optional[str] = Field(
        None,
        description="Description of the input medicine fetched from dataset"
    )

    recommended_drugs: List[str] = Field(
        ...,
        description="List of similar or alternative medicines"
    )

    model_version: str = Field(
        ...,
        description="Drug recommendation model version"
    )