import { apiRequest } from "../utils/api";

export const getFeesByClass = (classId) => {
  return apiRequest(`/fees/${classId}`, {
    method: "GET"
  });
};

export const createFees = (payload) => {
  return apiRequest("/fees", {
    method: "POST",
    body: JSON.stringify(payload)
  });
};

export const updateFees = (classId, payload) => {
  return apiRequest(`/fees/${classId}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
};

export const getAllFees = () => {
  return apiRequest("/fees", {
    method: "GET"
  });
};

