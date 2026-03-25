from typing import List, Optional
from pydantic import BaseModel, Field

from app.schemas.common import BaseAPIResponse, MetaInfo


# =====================================================
# REQUEST SCHEMA
# =====================================================

class HeartRiskRequest(BaseModel):
    """
    Request payload for heart disease risk assessment.
    Matches Streamlit input fields EXACTLY.
    """

    # -------------------------
    # Demographics
    # -------------------------
    gender: str
    race: str
    age_category: str

    # -------------------------
    # Medical History
    # -------------------------
    general_health: str
    heart_attack: str
    stroke: str
    kidney_disease: str
    diabetes: str
    asthma: str
    depressive_disorder: str
    walking_difficulty: str

    # -------------------------
    # Health Access & BMI
    # -------------------------
    bmi: str
    health_care_provider: str
    could_not_afford_doctor: str
    last_checkup: str

    # -------------------------
    # Lifestyle
    # -------------------------
    smoking_status: str
    sleep_category: str
    drinks_category: str
    binge_drinking: str
    exercise_status: str

    # -------------------------
    # Physical & Mental Health
    # -------------------------
    physical_health_status: str
    mental_health_status: str


# =====================================================
# EXPLAINABILITY SCHEMAS
# =====================================================

class HeartRiskExplanation(BaseModel):
    """
    Single explainable risk factor.
    """
    factor: str = Field(..., example="History of Stroke")
    contribution: float = Field(..., example=27.98)
    message: str = Field(..., example="History of stroke significantly increases cardiovascular risk.")
    recommendation: str = Field(..., example="Follow neurologist guidance and adhere to medications.")


class HeartRiskChartSlice(BaseModel):
    """
    Pie chart data for frontend visualization.
    """
    label: str = Field(..., example="Stroke")
    value: float = Field(..., example=27.98)


# =====================================================
# RESPONSE SCHEMA
# =====================================================

class HeartRiskResult(BaseModel):
    """
    Final heart disease risk assessment output.
    """
    risk_percentage: float = Field(..., example=45.92)
    risk_level: str = Field(..., example="moderate")

    explanations: List[HeartRiskExplanation]
    chart: List[HeartRiskChartSlice]


class HeartRiskResponse(BaseAPIResponse):
    """
    API response for heart disease risk assessment.
    """
    result: HeartRiskResult
    meta: Optional[MetaInfo] = None
