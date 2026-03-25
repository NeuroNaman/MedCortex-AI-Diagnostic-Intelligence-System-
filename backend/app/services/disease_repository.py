import logging
import ast
import pandas as pd
from typing import Dict, Any

from app.core.exceptions import NotFoundError
from app.core.config import settings

logger = logging.getLogger(__name__)


class DiseaseRepository:
    """
    Repository for disease reference data.
    Handles all dataset access (CSV / DB later).
    """

    def __init__(self) -> None:
        logger.info("Loading disease reference datasets")

        self.description = pd.read_csv(
            f"{settings.DATA_DIR}/Disease-Prediction-and-Medical dataset/description.csv"
        )
        self.precautions = pd.read_csv(
            f"{settings.DATA_DIR}/Disease-Prediction-and-Medical dataset/precautions_df.csv"
        )
        self.medications = pd.read_csv(
            f"{settings.DATA_DIR}/Disease-Prediction-and-Medical dataset/medications.csv"
        )
        self.diets = pd.read_csv(
            f"{settings.DATA_DIR}/Disease-Prediction-and-Medical dataset/diets.csv"
        )
        self.workout = pd.read_csv(
            f"{settings.DATA_DIR}/Disease-Prediction-and-Medical dataset/workout_df.csv"
        )

        logger.info("Disease reference datasets loaded successfully")

    # -------------------------------------------------
    # Public API
    # -------------------------------------------------

    def get_disease_info(self, disease: str) -> Dict[str, Any]:
        """
        Fetch full medical information for a disease.
        """

        if disease not in self.description["Disease"].values:
            raise NotFoundError(f"Disease '{disease}' not found")

        description = self.description.loc[
            self.description["Disease"] == disease, "Description"
        ].values[0]

        precautions = (
            self.precautions.loc[
                self.precautions["Disease"] == disease,
                ["Precaution_1", "Precaution_2", "Precaution_3", "Precaution_4"],
            ]
            .values.flatten()
            .tolist()
        )

        medications = ast.literal_eval(
            self.medications.loc[
                self.medications["Disease"] == disease, "Medication"
            ].values[0]
        )

        diet = ast.literal_eval(
            self.diets.loc[
                self.diets["Disease"] == disease, "Diet"
            ].values[0]
        )

        workout = self.workout.loc[
            self.workout["disease"] == disease, "workout"
        ].tolist()

        return {
            "description": description,
            "precautions": precautions,
            "medications": medications,
            "diet": diet,
            "workout": workout,
        }

    def get_recommendations(self, disease: str) -> Dict[str, Any]:
        """
        Alias used by recommendation endpoint.
        """
        return self.get_disease_info(disease)
