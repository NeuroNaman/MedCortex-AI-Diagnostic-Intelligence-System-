import axios from "axios";

const API_BASE = "http://localhost:8000"; // adjust if needed

export const recommendDrug = async (medicineName) => {
  const response = await axios.post(
    `${API_BASE}/api/drug/recommend`,
    { medicine_name: medicineName }
  );
  return response.data;
};

export const getAllMedicines = async () => {
  const response = await axios.get(
    `${API_BASE}/api/drug/medicines`
  );
  return response.data;
};
