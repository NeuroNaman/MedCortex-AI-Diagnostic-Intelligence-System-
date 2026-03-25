import logging
from typing import List

from thefuzz import process

from app.core.exceptions import (
    ValidationDomainError,
    NotFoundError,
)
from app.ml.disease_model import DiseaseInferenceModel
from app.services.disease_repository import DiseaseRepository

from app.schemas.disease import (
    DiseasePredictionResponse,
    DiseasePredictionResult,
)
from app.schemas.common import MetaInfo


logger = logging.getLogger(__name__)


class DiseaseService:
    """
    Service layer for disease-related use cases.
    Owns orchestration, validation, and business rules.
    """

    def __init__(
        self,
        inference_model: DiseaseInferenceModel,
        repository: DiseaseRepository,
        valid_symptoms: List[str],
    ) -> None:
        self.inference_model = inference_model
        self.repository = repository
        self.valid_symptoms = valid_symptoms

    # -----------------------------
    # Internal helpers
    # -----------------------------

    def _normalize_symptoms(self, symptoms: List[str]) -> List[str]:
        """
        Normalize and correct symptom spellings (Streamlit parity).
        """
        normalized = []

        for symptom in symptoms:
            match, score = process.extractOne(
                symptom, self.valid_symptoms
            )
            if score >= 80:
                normalized.append(match)

        if not normalized:
            raise ValidationDomainError(
                "No valid symptoms detected after normalization"
            )

        return list(set(normalized))

    # -----------------------------
    # Public use cases
    # -----------------------------

    def predict_disease(
        self, symptoms: List[str]
    ) -> DiseasePredictionResponse:
        """
        Predict disease and return full medical recommendations
        (EXACT Streamlit behavior).
        """
        logger.info("Starting disease prediction")

        # 1️⃣ Normalize symptoms
        normalized_symptoms = self._normalize_symptoms(symptoms)

        # 2️⃣ Predict disease
        disease, confidence = self.inference_model.predict(
            normalized_symptoms
        )

        if disease == "Unknown Disease":
            raise NotFoundError("Unable to determine disease")

        # 3️⃣ Fetch full disease information
        info = self.repository.get_disease_info(disease)

        # 4️⃣ Build response (schema-aligned)
        response = DiseasePredictionResponse(
            success=True,
            result=DiseasePredictionResult(
                disease=disease,
                description=info["description"],
                precautions=info["precautions"],
                medications=info["medications"],
                diet=info["diet"],          # ✅ FIXED
                workout=info["workout"],    # ✅ FIXED
            ),
            meta=MetaInfo(
                model_name=type(self.inference_model.model).__name__,
                confidence=confidence,
                warnings=(
                    ["Low confidence prediction"]
                    if confidence is not None and confidence < 0.5
                    else []
                ),
            ),
        )

        return response
