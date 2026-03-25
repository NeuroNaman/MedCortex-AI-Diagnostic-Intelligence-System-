from fastapi import APIRouter

from app.api.disease import router as disease_router
from app.api.heart import router as heart_router
from app.api.alzheimers import router as alzheimers_router
from app.api.medibot import router as medibot_router
from app.api.drug import router as drug_router   # ✅ ADD THIS

api_router = APIRouter(prefix="/api")

# ----------------------------------------
# System / Health routes
# ----------------------------------------
@api_router.get("/ping", tags=["system"])
def ping():
    return {"status": "alive"}

# ----------------------------------------
# Domain Routers
# ----------------------------------------

api_router.include_router(
    disease_router,
    prefix="/disease",
    tags=["Disease Prediction"]
)

api_router.include_router(
    heart_router,
    prefix="/heart",
    tags=["Heart Disease Risk"]
)

api_router.include_router(
    alzheimers_router,
    prefix="/alzheimers",
    tags=["Alzheimer Prediction"]
)

api_router.include_router(
    medibot_router,
    prefix="/medibot",
    tags=["Medibot"]
)

api_router.include_router(
    drug_router,
    prefix="/drug",
    tags=["Drug Recommendation"]
)
