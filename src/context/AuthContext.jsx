import React, { createContext, useState, useEffect, useContext } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';

export const AuthContext = createContext(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

// This function creates a mock token to manage the session on the frontend
const createMockToken = (email) => {
    let role = "USER";
    if (email.toLowerCase().includes('admin')) role = "ADMIN";
    if (email.toLowerCase().includes('manager')) role = "MANAGER";

    const mockPayload = {
        sub: email,
        role: role,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24), // Token expires in 24 hours
    };
    return `mock-header.${btoa(JSON.stringify(mockPayload))}.mock-signature`;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const decodedUser = jwtDecode(token);
        if (decodedUser.exp * 1000 > Date.now()) {
            setUser(decodedUser);
        } else {
            localStorage.removeItem('token');
        }
      }
    } catch (error) {
      console.error("Token decoding failed, removing invalid token:", error);
      localStorage.removeItem('token');
    } finally {
        setLoading(false);
    }
  }, []);

  // --- THIS IS THE CORRECTED LOGIN FUNCTION ---
  const login = async (credentials) => {
    try {
      // Step 1: Make the API call to the backend. The 'await' keyword is crucial.
      // It will pause the function here and wait for the backend's response.
      await api.post('/auth/login', credentials);

      // Step 2: This part of the code will ONLY run if the backend responds with a success status (200 OK).
      // If the credentials are bad, the backend sends an error (401 Unauthorized), and this section is skipped.
      const token = createMockToken(credentials.email);
      const decodedUser = jwtDecode(token);
      localStorage.setItem('token', token);
      setUser(decodedUser);

    } catch (error) {
      // Step 3: This part of the code ONLY runs if the API call failed.
      // We will re-throw the error so the LoginPage component can catch it and display a message.
      console.error("Login failed in AuthContext:", error);
      throw new Error("Invalid credentials or account not approved by admin.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = { user, loading, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

