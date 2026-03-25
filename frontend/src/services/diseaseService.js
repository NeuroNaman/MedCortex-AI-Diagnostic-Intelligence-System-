import axios from "axios";

const API_BASE = "http://localhost:8000"; // change if needed

export const predictDisease = async (symptoms) => {
  const response = await axios.post(
    `${API_BASE}/api/disease/predict`,
    { symptoms }
  );
  return response.data;
};

export const getRecommendations = async (diseaseName) => {
  const response = await axios.get(
    `${API_BASE}/api/disease/${diseaseName}/recommendations`
  );
  return response.data;
};
