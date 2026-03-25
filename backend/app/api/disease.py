from fastapi import APIRouter, Depends

from app.schemas.disease import (
    DiseasePredictionRequest,
    DiseasePredictionResponse,
    DiseaseRecommendationResponse,
)
from app.services.disease_service import DiseaseService
from app.services.disease_repository import DiseaseRepository
from app.ml.disease_model import DiseaseInferenceModel


# router = APIRouter(prefix="/disease", tags=["Disease"])
router = APIRouter()



# -------------------------------------------------
# Dependency wiring
# -------------------------------------------------

def get_disease_repository() -> DiseaseRepository:
    """
    Dependency factory for DiseaseRepository.
    """
    return DiseaseRepository()


def get_disease_service(
    repository: DiseaseRepository = Depends(get_disease_repository),
) -> DiseaseService:
    """
    Dependency factory for DiseaseService.
    """
    from app.utils.symptoms import SYMPTOM_INDEX, DISEASE_MAPPING

    inference_model = DiseaseInferenceModel(
        symptom_index=SYMPTOM_INDEX,
        disease_mapping=DISEASE_MAPPING,
    )

    return DiseaseService(
        inference_model=inference_model,
        repository=repository,
        valid_symptoms=list(SYMPTOM_INDEX.keys()),
    )


# -------------------------------------------------
# Endpoints
# -------------------------------------------------

@router.post(
    "/predict",
    response_model=DiseasePredictionResponse,
)
def predict_disease(
    request: DiseasePredictionRequest,
    service: DiseaseService = Depends(get_disease_service),
) -> DiseasePredictionResponse:
    """
    Predict disease based on symptoms
    (full Streamlit-parity response).
    """
    return service.predict_disease(request.symptoms)


@router.get(
    "/{disease_name}/recommendations",
    response_model=DiseaseRecommendationResponse,
)
def get_disease_recommendations(
    disease_name: str,
    repository: DiseaseRepository = Depends(get_disease_repository),
) -> DiseaseRecommendationResponse:
    """
    Get medical recommendations for a disease.
    """
    data = repository.get_recommendations(disease_name)

    # 🔥 FIX: enrich result to satisfy schema
    return DiseaseRecommendationResponse(
        success=True,
        result={
            "disease": disease_name,
            **data,
        },
    )
