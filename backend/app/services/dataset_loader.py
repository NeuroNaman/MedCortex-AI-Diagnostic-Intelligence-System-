"""
Dataset Loader Service
----------------------
Loads and caches disease- and drug-related CSV datasets.

Design guarantees:
- Load once, reuse everywhere
- No ML logic
- Runtime-safe
- Deterministic
"""

from pathlib import Path
from typing import Dict, List, Optional
import pandas as pd
import ast
import logging

logger = logging.getLogger("dataset-loader")

# --------------------------------------------------
# PROJECT ROOT & DATA ROOT
# --------------------------------------------------
# backend/app/services/dataset_loader.py
# parents[3] -> backend/
PROJECT_ROOT = Path(__file__).resolve().parents[2]
DATA_ROOT = PROJECT_ROOT / "data"


class DatasetLoader:
    """
    Centralized dataset loading and caching layer.
    """

    def __init__(self):
        # -------------------------------
        # Disease-related caches
        # -------------------------------
        self.descriptions: Dict[str, str] = {}
        self.diets: Dict[str, List[str]] = {}
        self.medications: Dict[str, List[str]] = {}
        self.precautions: Dict[str, List[str]] = {}
        self.workouts: Dict[str, List[str]] = {}
        self.symptom_severity: Dict[str, int] = {}
        self.disease_symptoms: Dict[str, List[str]] = {}

        # -------------------------------
        # Drug-related cache
        # -------------------------------
        self.drug_descriptions: Dict[str, str] = {}

        self._load_all()

    # --------------------------------------------------
    # PUBLIC GETTERS
    # --------------------------------------------------

    # Disease
    def get_description(self, disease: str) -> Optional[str]:
        return self.descriptions.get(disease)

    def get_diet(self, disease: str) -> List[str]:
        return self.diets.get(disease, [])

    def get_medications(self, disease: str) -> List[str]:
        return self.medications.get(disease, [])

    def get_precautions(self, disease: str) -> List[str]:
        return self.precautions.get(disease, [])

    def get_workouts(self, disease: str) -> List[str]:
        return self.workouts.get(disease, [])

    def get_symptom_severity(self, symptom: str) -> int:
        return self.symptom_severity.get(symptom.lower(), 0)

    def get_known_symptoms(self, disease: str) -> List[str]:
        return self.disease_symptoms.get(disease, [])

    # Drug
    def get_drug_description(self, drug_name: str) -> Optional[str]:
        return self.drug_descriptions.get(drug_name)

    # --------------------------------------------------
    # LOADERS
    # --------------------------------------------------

    def _load_all(self):
        logger.info("Loading datasets from disk")
        self._load_disease_datasets()
        self._load_drug_descriptions()
        logger.info("All datasets loaded successfully")

    # -------------------------------
    # Disease loaders
    # -------------------------------

    def _load_disease_datasets(self):
        disease_dir = DATA_ROOT / "Disease-Prediction-and-Medical dataset"

        if not disease_dir.exists():
            logger.warning(f"Disease dataset directory not found: {disease_dir}")
            return

        # Description
        df = pd.read_csv(disease_dir / "description.csv")
        self.descriptions = dict(zip(df["Disease"], df["Description"]))

        # Diets
        df = pd.read_csv(disease_dir / "diets.csv")
        for _, row in df.iterrows():
            self.diets[row["Disease"]] = ast.literal_eval(row["Diet"])

        # Medications
        df = pd.read_csv(disease_dir / "medications.csv")
        for _, row in df.iterrows():
            self.medications[row["Disease"]] = ast.literal_eval(row["Medication"])

        # Precautions
        df = pd.read_csv(disease_dir / "precautions_df.csv")
        for _, row in df.iterrows():
            disease = row["Disease"]
            values = [
                str(row[col]).strip()
                for col in df.columns
                if col.startswith("Precaution") and pd.notna(row[col])
            ]
            self.precautions[disease] = values

        # Workouts
        df = pd.read_csv(disease_dir / "workout_df.csv")
        self.workouts = (
            df.groupby("disease")["workout"]
            .apply(list)
            .to_dict()
        )

        # Symptom severity
        df = pd.read_csv(disease_dir / "Symptom-severity.csv")
        self.symptom_severity = {
            row["Symptom"].lower(): int(row["weight"])
            for _, row in df.iterrows()
        }

        # Disease symptoms
        df = pd.read_csv(disease_dir / "symptoms_df.csv")
        disease_map: Dict[str, set] = {}

        for _, row in df.iterrows():
            disease = row["Disease"]
            disease_map.setdefault(disease, set())

            for col in df.columns:
                if col.startswith("Symptom") and pd.notna(row[col]):
                    disease_map[disease].add(row[col].strip().lower())

        self.disease_symptoms = {
            disease: sorted(list(symptoms))
            for disease, symptoms in disease_map.items()
        }

    # -------------------------------
    # Drug loaders
    # -------------------------------

    def _load_drug_descriptions(self):
        """
        Loads drug descriptions from medicine.csv
        Used ONLY by Drug Recommendation module
        """
        drug_path = DATA_ROOT / "Drug reccommendation" / "medicine.csv"

        if not drug_path.exists():
            logger.warning(f"Drug dataset not found at {drug_path}")
            return

        df = pd.read_csv(drug_path)
        df["Drug_Name"] = df["Drug_Name"].astype(str).str.strip()

        self.drug_descriptions = {
            name: str(desc).replace("\xa0", " ").replace("Â", "").strip()
            for name, desc in zip(df["Drug_Name"], df["Description"])
        }
