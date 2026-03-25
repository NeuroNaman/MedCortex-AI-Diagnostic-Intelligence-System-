import logging
import pickle
from pathlib import Path

from app.core.config import settings

logger = logging.getLogger(__name__)

# =====================================================
# DISEASE MODEL LOADER (EXISTING)
# =====================================================

def load_disease_model():
    logger.info("Loading disease prediction model...")
    with open(settings.DISEASE_MODEL_PATH, "rb") as f:
        model = pickle.load(f)
    logger.info("Disease prediction model loaded successfully")
    return model


# =====================================================
# HEART RISK MODEL LOADERS (NEW)
# =====================================================

def load_heart_risk_model():
    """
    Loads the trained heart disease risk model.
    (EasyEnsembleClassifier with LightGBM inside)
    """
    logger.info("Loading heart risk prediction model...")

    model_path = (
        Path(settings.MODELS_DIR)
        / "third_feature_models"
        / "best_model.pkl"
    )

    with open(model_path, "rb") as f:
        model = pickle.load(f)

    logger.info("Heart risk prediction model loaded successfully")
    return model


def load_heart_encoder():
    """
    Loads the categorical encoder used during training.
    """
    logger.info("Loading heart feature encoder...")

    encoder_path = (
        Path(settings.MODELS_DIR)
        / "third_feature_models"
        / "cbe_encoder.pkl"
    )

    with open(encoder_path, "rb") as f:
        encoder = pickle.load(f)

    logger.info("Heart feature encoder loaded successfully")
    return encoder
