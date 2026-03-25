import logging
from pathlib import Path

import pandas as pd
import joblib

from .xai import generate_explanation
from .config import (
    PTRACCAT_CATEGORIES,
    APOE_CATEGORIES,
    PTHETHCAT_CATEGORIES,
    APOE4_CATEGORIES,
    PTGENDER_CATEGORIES,
    IMPUTED_CATEGORIES,
    ABBREVIATION,
    CONDITION_DESCRIPTION
)

# --------------------------------------------------
# Logger (consistent with rest of backend)
# --------------------------------------------------

logger = logging.getLogger(__name__)

# --------------------------------------------------
# Model loader (backend/models/)
# --------------------------------------------------

MODEL_PATH = (
    Path(__file__)
    .resolve()
    .parents[3]   # backend/
    / "models"
    / "alzheimers"
    / "alzheimers_model.pkl"
)


def _load_model():
    logger.info("Loading Alzheimer prediction model...")
    model = joblib.load(MODEL_PATH)
    logger.info("Alzheimer prediction model loaded successfully")
    return model


# --------------------------------------------------
# One-hot encoder (ORDER MATTERS — DO NOT TOUCH)
# --------------------------------------------------

def _convert_to_one_hot(selected_value: str, categories: list, user_input: list):
    for category in categories:
        user_input.append(category == selected_value)


# --------------------------------------------------
# Main prediction function
# --------------------------------------------------

def predict_alzheimer(request):
    """
    request: AlzheimerPredictionRequest
    """

    logger.info(
        "Starting Alzheimer prediction | age=%s | mmse=%s | apoe4=%s",
        request.age,
        request.mmse,
        request.apoe4,
    )

    # -------------------------------
    # Base numeric features
    # -------------------------------
    user_input = [
        request.age,
        request.education,
        request.mmse
    ]

    # -------------------------------
    # One-hot encodings
    # -------------------------------
    _convert_to_one_hot(
        f"PTRACCAT_{request.race}",
        PTRACCAT_CATEGORIES,
        user_input
    )

    _convert_to_one_hot(
        f"APOE Genotype_{request.apoe_genotype}",
        APOE_CATEGORIES,
        user_input
    )

    _convert_to_one_hot(
        f"PTETHCAT_{request.ethnicity}",
        PTHETHCAT_CATEGORIES,
        user_input
    )

    _convert_to_one_hot(
        request.apoe4,
        APOE4_CATEGORIES,
        user_input
    )

    _convert_to_one_hot(
        f"PTGENDER_{request.gender}",
        PTGENDER_CATEGORIES,
        user_input
    )

    _convert_to_one_hot(
        f"imputed_genotype_{request.imputed_genotype}",
        IMPUTED_CATEGORIES,
        user_input
    )

    # -------------------------------
    # Convert to DataFrame
    # -------------------------------
    input_df = pd.DataFrame([user_input])

    # -------------------------------
    # Load model & predict
    # -------------------------------
    model = _load_model()

    prediction_code = model.predict(input_df)[0]

    proba = model.predict_proba(input_df)[0]
    confidence_percentage = round(float(max(proba)) * 100, 2)

    logger.info(
        "Alzheimer prediction completed | code=%s | confidence=%.2f",
        prediction_code,
        confidence_percentage
    )

    # -------------------------------
    # Build response
    # -------------------------------
    response = {
        "code": prediction_code,
        "diagnosis": ABBREVIATION[prediction_code],
        "description": CONDITION_DESCRIPTION[prediction_code],
        "confidence_percentage": confidence_percentage
    }

    # Add explanation ONLY for LMCI / AD
    if prediction_code in ["LMCI", "AD"]:
        response["explanation"] = generate_explanation(
            request,
            prediction_code
        )

    return response

