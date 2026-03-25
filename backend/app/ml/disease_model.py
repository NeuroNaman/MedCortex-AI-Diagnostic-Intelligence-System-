import logging
from typing import List, Dict, Tuple

import numpy as np

from app.ml.loaders import load_disease_model
from app.core.exceptions import InferenceError

logger = logging.getLogger(__name__)


class DiseaseInferenceModel:
    """
    Encapsulates disease prediction inference logic.
    Framework-agnostic, production-safe.
    """

    def __init__(
        self,
        symptom_index: Dict[str, int],
        disease_mapping: Dict[int, str],
    ) -> None:
        self.symptom_index = symptom_index
        self.disease_mapping = disease_mapping
        self.model = load_disease_model()

        # 🔒 HARD GUARD — prevents silent ML bugs
        expected = getattr(self.model, "n_features_in_", None)
        actual = len(self.symptom_index)

        if expected is not None and expected != actual:
            raise RuntimeError(
                f"Feature mismatch: model expects {expected} features, "
                f"but symptom index has {actual}"
            )

    def _vectorize(self, symptoms: List[str]) -> np.ndarray:
        """
        Convert symptoms into a full-length model input vector.
        ALWAYS returns the exact feature size expected by the model.
        """
        try:
            # ✅ ALWAYS allocate full feature space (132)
            vector = np.zeros(self.model.n_features_in_, dtype=int)

            for symptom in symptoms:
                key = symptom.strip().lower()
                idx = self.symptom_index.get(key)

                if idx is not None:
                    vector[idx] = 1

            return vector.reshape(1, -1)

        except Exception as exc:
            logger.exception("Failed to vectorize symptoms")
            raise InferenceError("Failed to process symptoms") from exc

    def predict(self, symptoms: List[str]) -> Tuple[str, float | None]:
        """
        Perform disease prediction.

        Returns:
            (predicted_disease, confidence_score)
        """
        try:
            input_vector = self._vectorize(symptoms)

            prediction = self.model.predict(input_vector)[0]

            confidence = None
            if hasattr(self.model, "predict_proba"):
                probabilities = self.model.predict_proba(input_vector)
                confidence = float(np.max(probabilities))

            disease = self.disease_mapping.get(
                prediction, "Unknown Disease"
            )

            return disease, confidence

        except Exception as exc:
            logger.exception("Disease inference failed")
            raise InferenceError("Disease prediction failed") from exc
