import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("bookswap_user")); } catch { return null; }
  });
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem("bookswap_token");
    if (!token) { setLoading(false); return; }
    api.get("/auth/me").then(({ data }) => {
      setUser(data.user); localStorage.setItem("bookswap_user", JSON.stringify(data.user));
    }).catch(() => { localStorage.removeItem("bookswap_token"); localStorage.removeItem("bookswap_user"); setUser(null); })
      .finally(() => setLoading(false));
  }, []);
  const login = (data) => {
    localStorage.setItem("bookswap_token", data.token);
    localStorage.setItem("bookswap_user", JSON.stringify(data.user));
    setUser(data.user);
  };
  const logout = () => {
    localStorage.removeItem("bookswap_token"); localStorage.removeItem("bookswap_user"); setUser(null);
  };
  return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
