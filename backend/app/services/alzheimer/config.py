# ---------- One-hot categories (ORDER MATTERS) ----------

PTRACCAT_CATEGORIES = [
    'PTRACCAT_Asian',
    'PTRACCAT_Black',
    'PTRACCAT_White'
]

APOE_CATEGORIES = [
    'APOE Genotype_2,2',
    'APOE Genotype_2,3',
    'APOE Genotype_2,4',
    'APOE Genotype_3,3',
    'APOE Genotype_3,4',
    'APOE Genotype_4,4'
]

PTHETHCAT_CATEGORIES = [
    'PTETHCAT_Hisp/Latino',
    'PTETHCAT_Not Hisp/Latino',
    'PTETHCAT_Unknown'
]

APOE4_CATEGORIES = [
    'APOE4_0',
    'APOE4_1',
    'APOE4_2'
]

PTGENDER_CATEGORIES = [
    'PTGENDER_Female',
    'PTGENDER_Male'
]

IMPUTED_CATEGORIES = [
    'imputed_genotype_True',
    'imputed_genotype_False'
]

# ---------- Model outputs ----------

ABBREVIATION = {
    "AD": "Alzheimer's Disease",
    "LMCI": "Late Mild Cognitive Impairment",
    "CN": "Cognitively Normal"
}

CONDITION_DESCRIPTION = {
    "AD": (
        "This indicates that the individual's data aligns with characteristics "
        "commonly associated with Alzheimer's disease. Alzheimer's disease is a "
        "progressive neurodegenerative disorder that affects memory and cognitive functions."
    ),
    "LMCI": (
        "This suggests that the individual is in a stage of mild cognitive impairment "
        "that is progressing towards Alzheimer's disease."
    ),
    "CN": (
        "This suggests that the individual has normal cognitive functioning without "
        "significant impairments."
    )
}
