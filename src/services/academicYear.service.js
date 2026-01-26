import { apiRequest } from "../utils/api";

/**
 * Get all academic years for logged-in school
 */
export const getAcademicYears = () => {
  return apiRequest("/academic-years", {
    method: "GET"
  });
};

/**
 * Get active academic year
 */
export const getActiveAcademicYear = () => {
  return apiRequest("/academic-years/active", {
    method: "GET"
  });
};

/**
 * Create a new academic year
 */
export const createAcademicYear = (payload) => {
  return apiRequest("/academic-years", {
    method: "POST",
    body: JSON.stringify(payload)
  });
};

/**
 * Set an academic year as active
 */
export const setActiveAcademicYear = (yearId) => {
  return apiRequest(`/academic-years/${yearId}/activate`, {
    method: "PATCH"
  });
};
