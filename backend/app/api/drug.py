"""
Drug Recommendation API
-----------------------
Industry-grade API wrapper around
similarity-based drug recommendation logic.
"""

import logging
from fastapi import APIRouter, HTTPException

from app.schemas.drug import (
    DrugRecommendationRequest,
    DrugRecommendationResponse
)

# ✅ Inference layer (REFRACTORED PATH)
from app.ml.drug.inference import (
    recommend_drugs,
    medicines_df
)

logger = logging.getLogger("drug-api")

router = APIRouter()


@router.post(
    "/recommend",
    response_model=DrugRecommendationResponse,
    summary="Recommend similar drugs"
)
def recommend_drug(request: DrugRecommendationRequest):
    """
    Recommend similar medicines using cosine similarity.

    Guarantees:
    - No model training
    - Deterministic recommendations
    - Uses precomputed similarity matrix
    """

    try:
        logger.info(
            "Drug recommendation request received",
            extra={"medicine_name": request.medicine_name}
        )

        # --------------------------------------------------
        # CALL INFERENCE LAYER
        # --------------------------------------------------
        result = recommend_drugs(request.medicine_name)

        return result

    except ValueError as exc:
        logger.warning(
            "Drug recommendation validation error",
            exc_info=True
        )
        raise HTTPException(
            status_code=400,
            detail=str(exc)
        )

    except Exception:
        logger.exception("Drug recommendation failed")
        raise HTTPException(
            status_code=500,
            detail="Drug recommendation service failed"
        )


@router.get(
    "/medicines",
    summary="List all available medicines"
)
def get_all_medicines():
    """
    Returns all medicine names for dropdown.
    """

    if medicines_df is None:
        return {
            "count": 0,
            "medicines": []
        }

    medicine_names = (
        medicines_df["Drug_Name"]
        .dropna()
        .astype(str)
        .sort_values()
        .tolist()
    )

    return {
        "count": len(medicine_names),
        "medicines": medicine_names
    }
