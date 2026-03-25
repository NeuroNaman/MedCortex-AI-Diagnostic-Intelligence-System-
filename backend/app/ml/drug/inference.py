"""
Drug Recommendation Inference Module
------------------------------------
Uses cosine similarity to recommend
similar drugs based on trained vectors.
"""

import pickle
import joblib
from pathlib import Path
from typing import Dict, Any

import pandas as pd

# --------------------------------------------------
# DATASET LOADER (DESCRIPTION SOURCE)
# --------------------------------------------------
from app.services.dataset_loader import DatasetLoader

# --------------------------------------------------
# PATH SETUP (ABSOLUTE, APP-SAFE)
# --------------------------------------------------

# app/ml/drug/inference.py → backend/
BASE_DIR = Path(__file__).resolve().parents[3]

MODELS_DIR = (
    BASE_DIR
    / "models"
    / "second_feature_models"
)

DATA_DIR = (
    BASE_DIR
    / "data"
    / "Drug reccommendation"
)

# --------------------------------------------------
# INIT DATASET LOADER (ONCE)
# --------------------------------------------------
dataset_loader = DatasetLoader()

# --------------------------------------------------
# LOAD MODELS (ONCE)
# --------------------------------------------------
try:
    with open(MODELS_DIR / "medicine_dict.pkl", "rb") as f:
        medicine_dict = pickle.load(f)

    similarity_matrix = joblib.load(
        MODELS_DIR / "similarity.joblib"
    )

    medicines_df = pd.DataFrame(medicine_dict)

except Exception as e:
    medicine_dict = None
    similarity_matrix = None
    medicines_df = None
    raise RuntimeError(
        f"❌ Drug model loading failed: {e}"
    )

# --------------------------------------------------
# CONFIG
# --------------------------------------------------
TOP_K = 5
MODEL_VERSION = "drug_sim_v1"

# --------------------------------------------------
# MAIN INFERENCE FUNCTION (CORE LOGIC — UNCHANGED)
# --------------------------------------------------
def recommend_drugs(medicine_name: str) -> Dict[str, Any]:
    """
    Recommend similar drugs using cosine similarity.
    """

    if medicines_df is None or similarity_matrix is None:
        raise RuntimeError(
            "Drug recommendation model not loaded"
        )

    if medicine_name not in medicines_df["Drug_Name"].values:
        raise ValueError(
            f"Medicine '{medicine_name}' not found"
        )

    # --------------------------------------------------
    # FIND MEDICINE INDEX
    # --------------------------------------------------
    medicine_index = medicines_df[
        medicines_df["Drug_Name"] == medicine_name
    ].index[0]

    distances = similarity_matrix[medicine_index]

    # --------------------------------------------------
    # TOP-K SIMILAR DRUGS
    # --------------------------------------------------
    similar_indices = sorted(
        enumerate(distances),
        key=lambda x: x[1],
        reverse=True
    )[1 : TOP_K + 1]

    recommendations = [
        medicines_df.iloc[i[0]]["Drug_Name"]
        for i in similar_indices
    ]

    # --------------------------------------------------
    # FETCH DESCRIPTION (FROM DATASET)
    # --------------------------------------------------
    description = dataset_loader.get_drug_description(
        medicine_name
    )

    return {
        "input_medicine": medicine_name,
        "description": description,
        "recommended_drugs": recommendations,
        "model_version": MODEL_VERSION
    }
