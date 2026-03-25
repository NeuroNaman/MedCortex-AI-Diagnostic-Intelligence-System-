from pydantic import BaseModel, Field
from typing import List, Literal, Optional


# --------------------------------------------------
# REQUEST SCHEMA
# --------------------------------------------------

class AlzheimerPredictionRequest(BaseModel):
    age: int = Field(
        78,
        ge=40,
        le=100,
        description="Patient age in years (realistic clinical range)"
    )
    education: int = Field(
        10,
        ge=0,
        le=30,
        description="Years of formal education"
    )
    mmse: int = Field(
        18,
        ge=0,
        le=30,
        description="Mini-Mental State Examination (MMSE) score"
    )

    race: Literal["Asian", "Black", "White"] = "White"
    apoe_genotype: Literal["2,2", "2,3", "2,4", "3,3", "3,4", "4,4"] = "3,4"
    ethnicity: Literal["Hisp/Latino", "Not Hisp/Latino", "Unknown"] = "Not Hisp/Latino"
    apoe4: Literal["APOE4_0", "APOE4_1", "APOE4_2"] = "APOE4_1"
    gender: Literal["Male", "Female"] = "Female"
    imputed_genotype: Literal["True", "False"] = "True"

    class Config:
        json_schema_extra = {
            "example": {
                "age": 78,
                "education": 10,
                "mmse": 18,
                "race": "White",
                "apoe_genotype": "3,4",
                "ethnicity": "Not Hisp/Latino",
                "apoe4": "APOE4_1",
                "gender": "Female",
                "imputed_genotype": "True"
            }
        }


# --------------------------------------------------
# EXPLANATION SCHEMA (XAI)
# --------------------------------------------------

class AlzheimerExplanation(BaseModel):
    summary: str
    key_observations: List[str]
    supporting_factors: List[str]
    risk_assessment: str
    explanation_type: str


# --------------------------------------------------
# RESPONSE SCHEMA
# --------------------------------------------------

class AlzheimerPredictionResponse(BaseModel):
    code: Literal["CN", "LMCI", "AD"]
    diagnosis: str
    description: str
    confidence_percentage: float
    explanation: Optional[AlzheimerExplanation] = None
