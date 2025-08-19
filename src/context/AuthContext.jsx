import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('welcome');

  const login = (userData) => {
    setUser(userData);
    setCurrentScreen('profile');
  };

  const logout = () => {
    setUser(null);
    setCurrentScreen('welcome');
  };

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, currentScreen, navigateTo }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};