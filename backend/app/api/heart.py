# from fastapi import APIRouter, Depends

# from app.schemas.heart import (
#     HeartRiskRequest,
#     HeartRiskResponse,
# )
# from app.ml.heart_model import HeartRiskInferenceModel
# from app.services.heart_explainer import HeartRiskExplainer
# from app.services.heart_risk_service import HeartRiskService


# # router = APIRouter(prefix="/heart", tags=["Heart"])
# router = APIRouter()



# # -------------------------------------------------
# # Dependency wiring
# # -------------------------------------------------

# def get_heart_risk_service() -> HeartRiskService:
#     """
#     Dependency factory for HeartRiskService.
#     """

#     # NOTE:
#     # These weights are intentionally static & deterministic.
#     # They represent OFFLINE-calibrated global importances.
#     feature_weights = {
#         "stroke": 0.24,
#         "kidney_disease": 0.16,
#         "diabetes": 0.14,
#         "smoking": 0.13,
#         "bmi": 0.12,
#         "mental_health": 0.11,
#         "physical_inactivity": 0.10,
#     }

#     inference_model = HeartRiskInferenceModel()
#     explainer = HeartRiskExplainer(
#         feature_weights=feature_weights
#     )

#     return HeartRiskService(
#         inference_model=inference_model,
#         explainer=explainer,
#     )


# # -------------------------------------------------
# # Endpoints
# # -------------------------------------------------

# @router.post(
#     "/risk-assessment",
#     response_model=HeartRiskResponse,
# )
# def assess_heart_risk(
#     request: HeartRiskRequest,
#     service: HeartRiskService = Depends(
#         get_heart_risk_service
#     ),
# ) -> HeartRiskResponse:
#     """
#     Assess heart disease risk and return
#     explainable AI output (Render-safe).
#     """
#     return service.assess_risk(
#         input_data=request.dict()
#     )


from fastapi import APIRouter, Depends

from app.schemas.heart import (
    HeartRiskRequest,
    HeartRiskResponse,
)

from app.ml.heart_model import HeartRiskInferenceModel
from app.services.heart_explainer import HeartRiskExplainer
from app.services.heart_risk_service import HeartRiskService


router = APIRouter()


# -------------------------------------------------
# Dependency wiring
# -------------------------------------------------

def get_heart_risk_service() -> HeartRiskService:

    inference_model = HeartRiskInferenceModel()

    explainer = HeartRiskExplainer(
        inference_model=inference_model
    )

    return HeartRiskService(
        inference_model=inference_model,
        explainer=explainer,
    )


# -------------------------------------------------
# Endpoints
# -------------------------------------------------

@router.post(
    "/risk-assessment",
    response_model=HeartRiskResponse,
)

def assess_heart_risk(
    request: HeartRiskRequest,
    service: HeartRiskService = Depends(get_heart_risk_service),
) -> HeartRiskResponse:

    return service.assess_risk(
        input_data=request.dict()
    )