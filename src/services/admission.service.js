import { apiRequest } from "../utils/api";

export const applyAdmission = (schoolCode, data) => {
  return apiRequest(`/admissions/apply/${schoolCode}`, {
    method: "POST",
    body: JSON.stringify(data)
  });
};

export const getAdmissions = (token) => {
  return apiRequest("/admissions", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};