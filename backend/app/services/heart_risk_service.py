import logging
from typing import Dict, Any

from app.core.exceptions import ValidationDomainError
from app.ml.heart_model import HeartRiskInferenceModel
from app.services.heart_explainer import HeartRiskExplainer

from app.schemas.heart import (
    HeartRiskResponse,
    HeartRiskResult,
)
from app.schemas.common import MetaInfo


logger = logging.getLogger(__name__)


class HeartRiskService:
    """
    Service layer for Heart Disease Risk Assessment.

    - Streamlit parity
    - Render-safe (NO SHAP)
    - Explainable AI via rule + importance hybrid
    """

    def __init__(
        self,
        inference_model: HeartRiskInferenceModel,
        explainer: HeartRiskExplainer,
    ) -> None:
        self.inference_model = inference_model
        self.explainer = explainer

    # --------------------------------------------------
    # Public API
    # --------------------------------------------------

    def assess_risk(
        self, input_data: Dict[str, Any]
    ) -> HeartRiskResponse:
        """
        Perform heart disease risk assessment.

        Returns:
        - risk percentage
        - risk level
        - explainable contributions
        - chart-ready data
        """

        logger.info("Starting heart disease risk assessment")

        self._validate_input(input_data)

        # 1️⃣ Predict risk percentage
        risk_percentage = self.inference_model.predict_risk(
            input_data
        )

        # 2️⃣ Generate explainable insights (Render-safe)
        explanations, chart = self.explainer.explain(
            input_data=input_data,
            risk_percentage=risk_percentage,
        )

        # 3️⃣ Risk bucket (Streamlit parity)
        if risk_percentage >= 70:
            risk_level = "high"
        elif risk_percentage >= 40:
            risk_level = "moderate"
        else:
            risk_level = "low"

        # 4️⃣ Build API response
        return HeartRiskResponse(
            success=True,
            result=HeartRiskResult(
                risk_percentage=round(risk_percentage, 2),
                risk_level=risk_level,
                explanations=explanations,
                chart=chart,
            ),
            meta=MetaInfo(
                model_name=type(
                    self.inference_model.model
                ).__name__,
                confidence=None,
                warnings=[],
            ),
        )

    # --------------------------------------------------
    # Internal helpers
    # --------------------------------------------------

    def _validate_input(self, input_data: Dict[str, Any]) -> None:
        """
        Minimal validation to avoid silent failures.
        """
        if not isinstance(input_data, dict):
            raise ValidationDomainError(
                "Invalid input format for heart risk assessment"
            )

        if not input_data:
            raise ValidationDomainError(
                "Empty input provided for heart risk assessment"
            )
