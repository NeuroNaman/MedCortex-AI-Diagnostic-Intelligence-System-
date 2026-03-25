import axios from "axios";

const API_BASE = "http://localhost:8000";

export const assessHeartRisk = async (payload) => {
  const response = await axios.post(
    `${API_BASE}/api/heart/risk-assessment`,
    payload
  );
  return response.data;
};
