# import logging
# from typing import Dict, List, Tuple

# from app.schemas.heart import (
#     HeartRiskExplanation,
#     HeartRiskChartSlice,
# )

# logger = logging.getLogger(__name__)


# class HeartRiskExplainer:
#     """
#     Render-safe explainability engine.
#     Produces SHAP-like contribution density WITHOUT SHAP.
#     """

#     def __init__(self, feature_weights: Dict[str, float]):
#         """
#         feature_weights:
#         Offline-computed global importances (sum ≈ 1.0)
#         Example:
#         {
#             "stroke": 0.28,
#             "kidney_disease": 0.17,
#             "smoking": 0.15,
#             "bmi": 0.12,
#             "mental_health": 0.10
#         }
#         """
#         self.feature_weights = feature_weights

#     # ==================================================
#     # Public API
#     # ==================================================

#     def explain(
#         self,
#         *,
#         input_data: Dict[str, str],
#         risk_percentage: float,
#     ) -> Tuple[List[HeartRiskExplanation], List[HeartRiskChartSlice]]:
#         """
#         Returns:
#         - Ordered explanations (text)
#         - Pie-chart compatible contribution slices
#         """

#         # 1️⃣ Detect active risk features
#         active_features = self._detect_active_features(input_data)

#         if not active_features:
#             logger.warning("No active explainable features detected")
#             return [], [
#                 HeartRiskChartSlice(
#                     label="Other Factors",
#                     value=100.0,
#                 )
#             ]

#         # 2️⃣ Collect raw importance scores
#         raw_scores = {
#             feature: self.feature_weights.get(feature, 0.0)
#             for feature in active_features
#         }

#         total_weight = sum(raw_scores.values())

#         if total_weight == 0:
#             logger.warning("Explainability weights sum to zero")
#             return [], [
#                 HeartRiskChartSlice(
#                     label="Other Factors",
#                     value=100.0,
#                 )
#             ]

#         # 3️⃣ Normalize to percentage density
#         normalized = {
#             feature: round((weight / total_weight) * 100, 2)
#             for feature, weight in raw_scores.items()
#         }

#         # 4️⃣ Build schema-safe outputs
#         explanations: List[HeartRiskExplanation] = []
#         chart: List[HeartRiskChartSlice] = []

#         for feature, pct in sorted(
#             normalized.items(),
#             key=lambda x: x[1],
#             reverse=True,
#         ):
#             explanations.append(
#                 HeartRiskExplanation(
#                     factor=self._humanize_feature(feature),
#                     contribution=pct,
#                     message=self._build_message(feature, pct),
#                     recommendation=self._build_recommendation(feature),
#                 )
#             )

#             chart.append(
#                 HeartRiskChartSlice(
#                     label=self._humanize_feature(feature),
#                     value=pct,
#                 )
#             )

#         # 5️⃣ Add "Other Factors" slice if needed
#         remaining = round(100.0 - sum(c.value for c in chart), 2)
#         if remaining > 0:
#             chart.append(
#                 HeartRiskChartSlice(
#                     label="Other Factors",
#                     value=remaining,
#                 )
#             )

#         return explanations, chart

#     # ==================================================
#     # Internal helpers
#     # ==================================================

#     def _detect_active_features(self, input_data: Dict[str, str]) -> List[str]:
#         """
#         Detects risk-relevant active features.
#         MUST mirror Streamlit logic exactly.
#         """
#         active = []

#         if input_data.get("stroke") == "yes":
#             active.append("stroke")

#         if input_data.get("kidney_disease") == "yes":
#             active.append("kidney_disease")

#         if input_data.get("diabetes") == "yes":
#             active.append("diabetes")

#         if input_data.get("smoking_status") != "never_smoked":
#             active.append("smoking")

#         if input_data.get("bmi") in {
#             "overweight_bmi_25_to_29_9",
#             "obese_bmi_30_or_more",
#         }:
#             active.append("bmi")

#         if input_data.get("mental_health_status") in {
#             "1_to_13_days_not_good",
#             "14_plus_days_not_good",
#         }:
#             active.append("mental_health")

#         return active

#     def _build_message(self, feature: str, contribution: float) -> str:
#         templates = {
#             "stroke": (
#                 "History of stroke contributed {c}% to your risk."
#             ),
#             "kidney_disease": (
#                 "Kidney disease contributed {c}% to your risk."
#             ),
#             "diabetes": (
#                 "Diabetes contributed {c}% to your risk."
#             ),
#             "smoking": (
#                 "Smoking status contributed {c}% to your risk."
#             ),
#             "bmi": (
#                 "BMI contributed {c}% to your risk."
#             ),
#             "mental_health": (
#                 "Mental health contributed {c}% to your risk."
#             ),
#         }

#         template = templates.get(
#             feature,
#             "This factor contributed {c}% to your risk."
#         )

#         return template.format(c=contribution)

#     def _build_recommendation(self, feature: str) -> str:
#         recommendations = {
#             "stroke": "Follow neurologist guidance and adhere to prescribed medications.",
#             "kidney_disease": "Monitor kidney function and follow a kidney-friendly diet.",
#             "diabetes": "Maintain blood sugar control through diet, exercise, and medication.",
#             "smoking": "Quit smoking to significantly reduce cardiovascular risk.",
#             "bmi": "Adopt a balanced diet and regular physical activity.",
#             "mental_health": "Seek mental health support and practice stress management.",
#         }

#         return recommendations.get(
#             feature,
#             "Consult a healthcare professional for personalized advice."
#         )

#     def _humanize_feature(self, feature: str) -> str:
#         return {
#             "stroke": "Stroke",
#             "kidney_disease": "Kidney Disease",
#             "diabetes": "Diabetes",
#             "smoking": "Smoking",
#             "bmi": "BMI",
#             "mental_health": "Mental Health",
#         }.get(feature, feature.replace("_", " ").title())

# import logging
# from typing import Dict, List, Tuple

# import numpy as np
# import pandas as pd
# import shap

# from app.schemas.heart import (
#     HeartRiskExplanation,
#     HeartRiskChartSlice,
# )

# logger = logging.getLogger(__name__)


# class HeartRiskExplainer:
#     """
#     SHAP explainability engine for heart risk model.
#     Compatible with EasyEnsemble(LightGBM) + CatBoostEncoder pipeline.
#     """

#     def __init__(self, inference_model):

#         self.model = inference_model.model
#         self.encoder = inference_model.encoder
#         self.expected_features = inference_model.expected_features

#         # -------------------------------------------------
#         # Extract LightGBM model from EasyEnsemble pipeline
#         # -------------------------------------------------
#         try:
#             pipeline = self.model.estimators_[0]
#             self.base_model = pipeline.steps[-1][1]
#             logger.info("Extracted LightGBM model from EasyEnsemble pipeline")

#         except Exception:
#             logger.warning("Could not extract pipeline, using raw model")
#             self.base_model = self.model

#         self.explainer = shap.TreeExplainer(self.base_model)

#     # -------------------------------------------------
#     # Public API
#     # -------------------------------------------------

#     def explain(
#         self,
#         *,
#         input_data: Dict[str, str],
#         risk_percentage: float,
#     ) -> Tuple[List[HeartRiskExplanation], List[HeartRiskChartSlice]]:

#         encoded = self._prepare_input(input_data)

#         shap_values = self.explainer.shap_values(encoded)

#         # -------------------------------------------------
#         # SHAP compatibility for different versions
#         # -------------------------------------------------
#         if isinstance(shap_values, list):
#             contributions = np.abs(shap_values[1][0])
#         else:
#             contributions = np.abs(shap_values[0])

#         total = contributions.sum()

#         if total == 0:
#             logger.warning("SHAP contributions sum to zero")

#             return [], [
#                 HeartRiskChartSlice(
#                     label="Other Factors",
#                     value=100.0,
#                 )
#             ]

#         normalized = {
#             encoded.columns[i]: round((contributions[i] / total) * 100, 2)
#             for i in range(len(encoded.columns))
#         }

#         explanations: List[HeartRiskExplanation] = []
#         chart: List[HeartRiskChartSlice] = []

#         for feature, pct in sorted(
#             normalized.items(),
#             key=lambda x: x[1],
#             reverse=True,
#         ):

#             explanations.append(
#                 HeartRiskExplanation(
#                     factor=self._humanize_feature(feature),
#                     contribution=pct,
#                     message=f"{self._humanize_feature(feature)} contributed {pct}% to your risk.",
#                     recommendation="Consult a healthcare professional for personalised advice.",
#                 )
#             )

#             chart.append(
#                 HeartRiskChartSlice(
#                     label=self._humanize_feature(feature),
#                     value=pct,
#                 )
#             )

#         return explanations, chart

#     # -------------------------------------------------
#     # Prepare encoded input
#     # -------------------------------------------------

#     def _prepare_input(self, input_data):

#         df = pd.DataFrame([input_data])

#         df = df.rename(columns={
#             "heart_attack": "ever_diagnosed_with_heart_attack",
#             "stroke": "ever_diagnosed_with_a_stroke",
#             "kidney_disease": "ever_told_you_have_kidney_disease",
#             "diabetes": "ever_told_you_had_diabetes",
#             "depressive_disorder": "ever_told_you_had_a_depressive_disorder",
#             "walking_difficulty": "difficulty_walking_or_climbing_stairs",
#             "could_not_afford_doctor": "could_not_afford_to_see_doctor",
#             "last_checkup": "length_of_time_since_last_routine_checkup",
#             "exercise_status": "exercise_status_in_past_30_Days",
#             "asthma": "asthma_Status",
#             "bmi": "BMI",
#         })

#         # Add missing columns
#         for col in self.expected_features:
#             if col not in df.columns:
#                 df[col] = "unknown"

#         df = df[self.expected_features]

#         encoded = self.encoder.transform(df)

#         return encoded

#     # -------------------------------------------------
#     # Human readable feature names
#     # -------------------------------------------------

#     def _humanize_feature(self, feature: str) -> str:
#         return feature.replace("_", " ").title()



import logging
from typing import Dict, List, Tuple

import numpy as np
import pandas as pd
import shap

from app.schemas.heart import (
    HeartRiskExplanation,
    HeartRiskChartSlice,
)

logger = logging.getLogger(__name__)


class HeartRiskExplainer:

    def __init__(self, inference_model):

        self.model = inference_model.model
        self.encoder = inference_model.encoder
        self.expected_features = inference_model.expected_features

        try:
            pipeline = self.model.estimators_[0]
            self.base_model = pipeline.steps[-1][1]
        except Exception:
            self.base_model = self.model

        self.explainer = shap.TreeExplainer(self.base_model)

    # -------------------------------------------------
    # Main explain API
    # -------------------------------------------------

    def explain(
        self,
        *,
        input_data: Dict[str, str],
        risk_percentage: float,
    ) -> Tuple[List[HeartRiskExplanation], List[HeartRiskChartSlice]]:

        encoded = self._prepare_input(input_data)

        shap_values = self.explainer.shap_values(encoded)

        if isinstance(shap_values, list):
            contributions = np.abs(shap_values[1][0])
        else:
            contributions = np.abs(shap_values[0])

        total = contributions.sum()

        if total == 0:
            return [], [
                HeartRiskChartSlice(label="Other Factors", value=100)
            ]

        normalized = {
            encoded.columns[i]: round((contributions[i] / total) * 100, 2)
            for i in range(len(encoded.columns))
        }

        explanations = []
        chart = []

        for feature, pct in sorted(
            normalized.items(),
            key=lambda x: x[1],
            reverse=True,
        ):

            factor = self._humanize_feature(feature)

            explanations.append(
                HeartRiskExplanation(
                    factor=factor,
                    contribution=pct,
                    message=self._build_message(feature, pct),
                    recommendation=self._build_recommendation(feature),
                )
            )

            chart.append(
                HeartRiskChartSlice(
                    label=factor,
                    value=pct,
                )
            )

        return explanations, chart

    # -------------------------------------------------
    # Prepare encoded input
    # -------------------------------------------------

    def _prepare_input(self, input_data):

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

        return encoded

    # -------------------------------------------------
    # Explanation Messages
    # -------------------------------------------------

    def _build_message(self, feature, pct):

        messages = {

            "ever_diagnosed_with_heart_attack":
                f"A previous heart attack contributed {pct}% to your risk. A history of heart attack is one of the strongest predictors of future cardiovascular events.",

            "general_health":
                f"Your overall general health status contributed {pct}% to your risk. Poor general health often reflects underlying medical conditions affecting cardiovascular wellbeing.",

            "age_category":
                f"Age contributed {pct}% to your risk. Cardiovascular risk naturally increases with age due to changes in blood vessels and accumulated health factors.",

            "ever_told_you_have_kidney_disease":
                f"Kidney disease contributed {pct}% to your risk. Kidney conditions are closely linked to cardiovascular complications.",

            "ever_diagnosed_with_a_stroke":
                f"A previous stroke contributed {pct}% to your risk. Stroke and heart disease share many vascular risk factors.",

            "ever_told_you_had_diabetes":
                f"Diabetes contributed {pct}% to your risk. Elevated blood sugar levels can damage blood vessels and increase cardiovascular risk.",

            "difficulty_walking_or_climbing_stairs":
                f"Difficulty walking or climbing stairs contributed {pct}% to your risk and may indicate reduced cardiovascular fitness.",

            "length_of_time_since_last_routine_checkup":
                f"The time since your last medical checkup contributed {pct}% to your risk. Regular health monitoring helps detect cardiovascular issues early.",

            "health_care_provider":
                f"Access to healthcare providers contributed {pct}% to your risk profile.",

            "race":
                f"Race contributed {pct}% to your risk. Certain demographic groups may have different cardiovascular risk patterns.",

            "physical_health_status":
                f"Physical health status contributed {pct}% to your risk. Frequent physical health issues can influence cardiovascular wellbeing.",

            "asthma_Status":
                f"Asthma status contributed {pct}% to your risk. Chronic respiratory conditions may influence overall cardiovascular health.",

            "ever_told_you_had_a_depressive_disorder":
                f"A history of depressive disorder contributed {pct}% to your risk. Mental health conditions can affect cardiovascular health through stress mechanisms.",

            "gender":
                f"Gender contributed {pct}% to your cardiovascular risk profile.",

            "drinks_category":
                f"Alcohol consumption contributed {pct}% to your risk. Excessive alcohol intake can negatively impact heart health.",

            "could_not_afford_to_see_doctor":
                f"Limited access to medical care contributed {pct}% to your risk profile.",

            "BMI":
                f"Body Mass Index contributed {pct}% to your risk. High BMI is associated with obesity which increases cardiovascular strain.",

            "smoking_status":
                f"Smoking status contributed {pct}% to your risk. Smoking damages blood vessels and increases heart disease risk.",

            "mental_health_status":
                f"Mental health status contributed {pct}% to your risk. Chronic stress and poor mental health can impact cardiovascular health.",

            "binge_drinking_status":
                f"Binge drinking behavior contributed {pct}% to your cardiovascular risk.",

            "exercise_status_in_past_30_Days":
                f"Physical activity levels contributed {pct}% to your risk. Regular exercise is essential for maintaining cardiovascular health.",

            "sleep_category":
                f"Sleep patterns contributed {pct}% to your risk. Poor sleep is associated with increased cardiovascular risk.",
        }

        return messages.get(feature, f"{feature} contributed {pct}% to your risk.")

    # -------------------------------------------------
    # Recommendations
    # -------------------------------------------------

    def _build_recommendation(self, feature):

        recommendations = {

            "ever_diagnosed_with_heart_attack":
                "Follow your cardiologist’s advice, take prescribed medications consistently, and maintain regular heart checkups.",

            "ever_diagnosed_with_a_stroke":
                "Follow neurological rehabilitation guidance and manage blood pressure, cholesterol, and lifestyle factors.",

            "ever_told_you_had_diabetes":
                "Maintain strict blood sugar control through diet, exercise, and prescribed medications.",

            "BMI":
                "Adopt a balanced diet and maintain a healthy weight through regular physical activity.",

            "smoking_status":
                "Quit smoking and consider smoking cessation programs to significantly reduce cardiovascular risk.",

            "exercise_status_in_past_30_Days":
                "Engage in regular physical activity such as walking, cycling, or moderate exercise.",

            "sleep_category":
                "Aim for consistent, quality sleep of 7–8 hours per night to support cardiovascular health.",
        }

        return recommendations.get(
            feature,
            "Consult a healthcare professional for personalised medical advice."
        )

    # -------------------------------------------------
    # Human readable labels
    # -------------------------------------------------

    def _humanize_feature(self, feature: str) -> str:
        return feature.replace("_", " ").title()