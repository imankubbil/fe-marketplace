'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, CartItem } from '@/types';
import { getAuthToken, setAuthToken, removeAuthToken, authAPI, cartAPI } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  cart: CartItem[];
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  refreshCart: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const existingToken = getAuthToken();
    if (existingToken) {
      setToken(existingToken);
      refreshCart();
    }
    setLoading(false);
  }, []);

  const refreshCart = async () => {
    try {
      const response = await cartAPI.getCart();
      setCart(response.cartItems || []);
    } catch (error) {
      console.error('Failed to refresh cart:', error);
      setCart([]);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login(email, password);
      setUser(response.user);
      setToken(response.token);
      setAuthToken(response.token);
      await refreshCart();
    } catch (error) {
      throw error;
    }
  };

  const register = async (email: string, password: string, fullName: string) => {
    try {
      const response = await authAPI.register(email, password, fullName);
      setUser(response.user);
      setToken(response.token);
      setAuthToken(response.token);
      await refreshCart();
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setCart([]);
    removeAuthToken();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        cart,
        loading,
        login,
        register,
        logout,
        refreshCart,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
