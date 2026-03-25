from functools import lru_cache
from typing import List, Optional
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


# -------------------------------------------------
# Base directory (Path object — DO NOT overwrite)
# -------------------------------------------------
BASE_PATH = Path(__file__).resolve().parents[2]  # backend/


class Settings(BaseSettings):
    """
    Global application configuration.
    Loaded from environment variables or .env file.
    """

    # -----------------------
    # Application
    # -----------------------
    APP_NAME: str = "AI-Powered Healthcare Intelligence Network"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = False

    # -----------------------
    # API / CORS
    # -----------------------
    CORS_ORIGINS: List[str] = Field(default_factory=lambda: ["*"])

    # -----------------------
    # Paths (SAFE, ABSOLUTE)
    # -----------------------
    BASE_DIR: str = str(BASE_PATH)
    DATA_DIR: str = str(BASE_PATH / "data")
    MODELS_DIR: str = str(BASE_PATH / "models")
    VECTORS_DIR: str = str(BASE_PATH / "vectors")

    # -----------------------
    # ML / Inference — Disease
    # -----------------------
    DISEASE_MODEL_PATH: str = str(
        BASE_PATH
        / "models"
        / "first_feature_models"
        / "RandomForest.pkl"
    )

    # -----------------------
    # ML / Inference — Heart Risk
    # -----------------------
    HEART_MODEL_PATH: str = str(
        BASE_PATH
        / "models"
        / "third_feature_models"
        / "best_model.pkl"
    )

    HEART_ENCODER_PATH: str = str(
        BASE_PATH
        / "models"
        / "third_feature_models"
        / "cbe_encoder.pkl"
    )

    # -----------------------
    # Runtime / Environment
    # -----------------------
    ENVIRONMENT: str = Field(
        default="development",
        env="ENVIRONMENT"
    )

    # -----------------------
    # LLM / AI Keys (✅ REQUIRED)
    # -----------------------
    GROQ_API_KEY: Optional[str] = None
    HF_TOKEN: Optional[str] = None

    # -----------------------
    # Pydantic v2 config
    # -----------------------
    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=True,
        extra="forbid",   # 🔒 strict (industry-grade)
    )


@lru_cache
def get_settings() -> Settings:
    """
    Cached settings instance.
    Ensures settings are loaded once per process.
    """
    return Settings()


# Singleton-style access
settings = get_settings()
