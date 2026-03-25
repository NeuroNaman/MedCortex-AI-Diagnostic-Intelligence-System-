import axios from "axios";

const API_BASE = "http://localhost:8000";

export const predictAlzheimer = async (data) => {
  const response = await axios.post(
    `${API_BASE}/api/alzheimers/predict`,
    data
  );
  return response.data;
};
