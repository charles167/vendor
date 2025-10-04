import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('mealSectionUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('mealSectionUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('mealSectionUser');
    }
  }, [user]);

  const login = async (emailOrPhone, password) => {
    setLoading(true);
    // --- SIMULATE API CALL ---
    await new Promise(resolve => setTimeout(resolve, 500)); 
    
    if (password === 'password') { // Simple check
      const loggedInUser = { 
        id: 'u123', 
        name: 'Elegance Store', 
        token: 'fake-jwt-token' 
      };
      setUser(loggedInUser);
      setLoading(false);
      return true;
    } else {
      setLoading(false);
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};