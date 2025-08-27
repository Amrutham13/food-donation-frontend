import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // user info {name, role, ...}
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load auth state from localStorage on app start
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("userName");
    const savedRole = localStorage.getItem("userRole");
    if (savedToken && savedUser && savedRole) {
      setToken(savedToken);
      setUser({ name: savedUser, role: savedRole });
    }
    setLoading(false);
  }, []);

  // Login function to set user and token, store in localStorage
  const login = ({ token, user }) => {
    setToken(token);
    setUser(user);
    localStorage.setItem("token", token);
    localStorage.setItem("userName", user.name);
    localStorage.setItem("userRole", user.role);
    localStorage.setItem("isLoggedIn", "true");
  };

  // Logout function to clear auth state and localStorage
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userRole");
    localStorage.removeItem("isLoggedIn");
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
