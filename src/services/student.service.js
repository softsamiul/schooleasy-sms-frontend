import { apiRequest } from "../utils/api";

export const createStudent = (payload) => {
  return apiRequest("/students", {
    method: "POST",
    body: JSON.stringify(payload)
  });
};

export const getStudents = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return apiRequest(`/students?${query}`, {
    method: "GET"
  });
};

export const getStudentById = (id) => {
  return apiRequest(`/students/${id}`, {
    method: "GET"
  });
};

export const getStudentStats = () => {
  return apiRequest("/students/stats", {
    method: "GET"
  });
};