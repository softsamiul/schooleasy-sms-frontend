import { createContext, useContext, useState } from "react";
import { login as loginApi } from "../services/auth.service";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const login = async (email, password) => {
    const res = await loginApi(email, password);
    setUser(res.user);
    setToken(res.accessToken);
    localStorage.setItem("token", res.accessToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * 👇 THIS EXPORT IS REQUIRED
 */
export const useAuth = () => {
  return useContext(AuthContext);
};
