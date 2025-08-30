// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if we're on student dashboard and set appropriate user
    const isStudentPage = window.location.pathname.includes('/student');
    
    setIsAuthenticated(true);
    
    if (isStudentPage) {
      // Set student user for student dashboard
      setUser({ 
        id: 3, // This matches student3 in the database
        username: "student3",
        role: "STUDENT"
      });
    } else {
      // Set trainer user for trainer dashboard
      setUser({ 
        id: 1, // This matches trainer1 in the database
        username: "trainer1",
        role: "TRAINER"
      });
    }
  }, []);

  const login = (username, password) => {
    // later connect to backend
    localStorage.setItem('token', 'demo-token');
    setIsAuthenticated(true);
    // Set proper user object with ID for testing
    setUser({ 
      id: 1, // This matches trainer1 in the database
      username: username || "trainer1",
      role: "TRAINER"
    });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  const switchToStudent = () => {
    setUser({ 
      id: 3, // This matches student3 in the database
      username: "student3",
      role: "STUDENT"
    });
  };

  const switchToTrainer = () => {
    setUser({ 
      id: 1, // This matches trainer1 in the database
      username: "trainer1",
      role: "TRAINER"
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      login, 
      logout, 
      switchToStudent, 
      switchToTrainer 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
