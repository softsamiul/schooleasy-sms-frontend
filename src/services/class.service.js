import { apiRequest } from "../utils/api";

export const getPublicClasses = (schoolCode) => {
  return apiRequest(`/classes/public/${schoolCode}`);
};