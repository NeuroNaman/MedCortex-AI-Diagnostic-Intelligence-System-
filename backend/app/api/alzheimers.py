from fastapi import APIRouter, HTTPException

from app.schemas.alzheimers import (
    AlzheimerPredictionRequest,
    AlzheimerPredictionResponse
)

from app.services.alzheimer.predictor import predict_alzheimer


# router = APIRouter(
#     tags=["Alzheimer Prediction"]
# )
router = APIRouter()


@router.post(
    "/predict",
    response_model=AlzheimerPredictionResponse
)
def predict(request: AlzheimerPredictionRequest):
    try:
        return predict_alzheimer(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
