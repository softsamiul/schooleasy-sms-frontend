import { apiRequest } from "../utils/api";

export const login = (role, email, password) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({role,  email, password })
  });
};
