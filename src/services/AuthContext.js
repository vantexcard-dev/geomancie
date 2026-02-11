import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasPaid, setHasPaid] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      const paymentStatus = await AsyncStorage.getItem('hasPaid');
      
      if (userData) {
        setUser(JSON.parse(userData));
      }
      if (paymentStatus === 'true') {
        setHasPaid(true);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      // Simulation de connexion
      const userData = {
        id: '1',
        email,
        name: 'Utilisateur Géomancie',
        phone: '+229 XX XX XX XX'
      };
      
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Erreur de connexion' };
    }
  };

  const register = async (userData) => {
    try {
      // Simulation d'inscription
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, error: 'Erreur d\'inscription' };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('hasPaid');
      setUser(null);
      setHasPaid(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const completePayment = async () => {
    try {
      await AsyncStorage.setItem('hasPaid', 'true');
      setHasPaid(true);
    } catch (error) {
      console.error('Payment error:', error);
    }
  };

  const value = {
    user,
    hasPaid,
    isLoading,
    login,
    register,
    logout,
    completePayment
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}