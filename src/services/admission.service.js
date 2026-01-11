import { apiRequest } from "../utils/api";

export const applyAdmission = (schoolCode, data) => {
  return apiRequest(`/admissions/apply/${schoolCode}`, {
    method: "POST",
    body: JSON.stringify(data)
  });
};
