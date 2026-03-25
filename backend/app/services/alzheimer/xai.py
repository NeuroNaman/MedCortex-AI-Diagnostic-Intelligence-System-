def generate_explanation(request, prediction_code):
    observations = []
    supporting = []

    # ---------------------------
    # Cognitive reasoning
    # ---------------------------
    if request.mmse <= 22:
        observations.append(
            "The MMSE score is significantly low, indicating severe cognitive impairment."
        )
    elif request.mmse <= 26:
        observations.append(
            "The MMSE score shows mild cognitive decline, suggesting early impairment."
        )
    else:
        observations.append(
            "The MMSE score indicates normal cognitive functioning."
        )

    # ---------------------------
    # Genetic risk
    # ---------------------------
    if request.apoe4 in ["APOE4_1", "APOE4_2"]:
        observations.append(
            "The presence of the APOE4 allele increases the risk of Alzheimer's disease."
        )
    else:
        supporting.append(
            "No significant genetic risk factors for Alzheimer's disease were detected."
        )

    # ---------------------------
    # Age factor
    # ---------------------------
    if request.age >= 65:
        observations.append(
            "Advanced age is a known risk factor for neurodegenerative diseases."
        )

    # ---------------------------
    # Education (cognitive reserve)
    # ---------------------------
    if request.education < 12:
        supporting.append(
            "Lower educational attainment may reduce cognitive reserve."
        )
    else:
        supporting.append(
            "Higher education contributes to better cognitive reserve."
        )

    # ---------------------------
    # Risk level
    # ---------------------------
    if prediction_code == "AD":
        risk = "High"
        summary = (
            "The model predicts Alzheimer's disease due to strong indicators of "
            "cognitive decline combined with genetic and age-related risk factors."
        )
    elif prediction_code == "LMCI":
        risk = "Moderate"
        summary = (
            "The model identifies early signs of cognitive impairment that may "
            "progress toward Alzheimer's disease."
        )
    else:
        risk = "Low"
        summary = (
            "The model finds no strong evidence of cognitive impairment or "
            "Alzheimer's-related risk."
        )

    return {
        "summary": summary,
        "key_observations": observations,
        "supporting_factors": supporting,
        "risk_assessment": risk,
        "explanation_type": "Patient-specific (descriptive)"
    }

