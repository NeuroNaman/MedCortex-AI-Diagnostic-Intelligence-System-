# import logging
# import pandas as pd
# import warnings

# # Suppress sklearn feature-name warning (safe for production)
# warnings.filterwarnings(
#     "ignore",
#     message="X does not have valid feature names"
# )

# from app.ml.loaders import (
#     load_heart_risk_model,
#     load_heart_encoder,
# )
# from app.core.exceptions import InferenceError

# logger = logging.getLogger(__name__)


# class HeartRiskInferenceModel:
#     """
#     Heart disease risk inference.
#     Encoder-safe, Render-safe, Streamlit-parity.
#     """

#     def __init__(self) -> None:
#         self.model = load_heart_risk_model()
#         self.encoder = load_heart_encoder()

#         # 🔐 Canonical training feature list
#         self.expected_features = list(self.encoder.feature_names_in_)

#     def predict_risk(self, input_data: dict) -> float:
#         try:
#             # 1️⃣ Convert input to DataFrame
#             df = pd.DataFrame([input_data])

#             # 2️⃣ API → TRAINING FEATURE MAPPING
#             df = df.rename(columns={
#                 "heart_attack": "ever_diagnosed_with_heart_attack",
#                 "stroke": "ever_diagnosed_with_a_stroke",
#                 "kidney_disease": "ever_told_you_have_kidney_disease",
#                 "diabetes": "ever_told_you_had_diabetes",
#                 "depressive_disorder": "ever_told_you_had_a_depressive_disorder",
#                 "walking_difficulty": "difficulty_walking_or_climbing_stairs",
#                 "could_not_afford_doctor": "could_not_afford_to_see_doctor",
#                 "last_checkup": "length_of_time_since_last_routine_checkup",
#                 "exercise_status": "exercise_status_in_past_30_Days",
#                 "asthma": "asthma_Status",
#                 "bmi": "BMI",
#             })

#             # 3️⃣ ADD ANY MISSING TRAINING COLUMNS (CRITICAL)
#             for col in self.expected_features:
#                 if col not in df.columns:
#                     df[col] = "unknown"

#             # 4️⃣ ORDER COLUMNS EXACTLY AS TRAINED
#             df = df[self.expected_features]

#             # 5️⃣ Encode
#             encoded = self.encoder.transform(df)

#             # 6️⃣ Predict probability
#             risk = self.model.predict_proba(encoded)[:, 1][0]

#             return float(risk * 100)

#         except Exception as exc:
#             logger.exception("Heart risk prediction failed")
#             raise InferenceError(
#                 "Heart disease risk prediction failed"
#             ) from exc



import logging
import pandas as pd
import warnings

warnings.filterwarnings(
    "ignore",
    message="X does not have valid feature names"
)

from app.ml.loaders import (
    load_heart_risk_model,
    load_heart_encoder,
)

from app.core.exceptions import InferenceError

logger = logging.getLogger(__name__)


class HeartRiskInferenceModel:

    def __init__(self) -> None:

        self.model = load_heart_risk_model()
        self.encoder = load_heart_encoder()

        self.expected_features = list(self.encoder.feature_names_in_)

    def predict_risk(self, input_data: dict) -> float:

        try:

            df = pd.DataFrame([input_data])

            df = df.rename(columns={
                "heart_attack": "ever_diagnosed_with_heart_attack",
                "stroke": "ever_diagnosed_with_a_stroke",
                "kidney_disease": "ever_told_you_have_kidney_disease",
                "diabetes": "ever_told_you_had_diabetes",
                "depressive_disorder": "ever_told_you_had_a_depressive_disorder",
                "walking_difficulty": "difficulty_walking_or_climbing_stairs",
                "could_not_afford_doctor": "could_not_afford_to_see_doctor",
                "last_checkup": "length_of_time_since_last_routine_checkup",
                "exercise_status": "exercise_status_in_past_30_Days",
                "asthma": "asthma_Status",
                "bmi": "BMI",
            })

            for col in self.expected_features:
                if col not in df.columns:
                    df[col] = "unknown"

            df = df[self.expected_features]

            encoded = self.encoder.transform(df)

            risk = self.model.predict_proba(encoded)[:, 1][0]

            return float(risk * 100)

        except Exception as exc:
            logger.exception("Heart risk prediction failed")

            raise InferenceError(
                "Heart disease risk prediction failed"
            ) from exc