// src/context/AuthContext.jsx
import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Inizializziamo lo stato leggendo direttamente dal localStorage se presente
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser && savedUser !== "undefined"
      ? JSON.parse(savedUser)
      : null;
  });

  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("token");
    return savedToken &&
      savedToken !== "undefined" &&
      savedToken !== "[object Object]"
      ? savedToken
      : null;
  });

  // 🔴 CORRETTO: Adesso prende PRIMA il token e POI l'utente (come chiamato in Login.jsx)
  const login = (tokenData, userData) => {
    if (!tokenData) return;

    localStorage.setItem("token", tokenData);
    localStorage.setItem("user", JSON.stringify(userData));

    setToken(tokenData);
    setUser(userData);
  };

  // Funzione di Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout, isAuthenticated: !!token }}
    >
      {children}
    </AuthContext.Provider>
  );
}
