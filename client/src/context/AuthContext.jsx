import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, getToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getToken());
  const [loading, setLoading] = useState(Boolean(getToken()));
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3000 ? null : prev));
    }, 3200);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      const profile = await api.getProfile();
      setUser(profile);
      return profile;
    } catch {
      localStorage.removeItem('nutrify_token');
      sessionStorage.removeItem('nutrify_token');
      setToken(null);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    refreshProfile();
  }, [refreshProfile]);

  const login = async ({ email, password, rememberMe }) => {
    const res = await api.login({ email, password });
    const jwt = res.Token;
    if (rememberMe) {
      localStorage.setItem('nutrify_token', jwt);
      sessionStorage.removeItem('nutrify_token');
    } else {
      sessionStorage.setItem('nutrify_token', jwt);
      localStorage.removeItem('nutrify_token');
    }
    setToken(jwt);
    setUser(res.user);
    showToast(`Welcome back, ${res.user?.name || 'friend'}!`);
    return res.user;
  };

  const register = async (payload) => {
    const res = await api.register(payload);
    if (res.createdOnly || !res.Token) {
      showToast('Account created! Please sign in to continue.');
      return { createdOnly: true };
    }
    const jwt = res.Token;
    localStorage.setItem('nutrify_token', jwt);
    setToken(jwt);
    setUser(res.user);
    showToast('Welcome to Nutrify! Your wellness space is ready.');
    return res.user;
  };

  const logout = () => {
    localStorage.removeItem('nutrify_token');
    sessionStorage.removeItem('nutrify_token');
    setToken(null);
    setUser(null);
    showToast('Signed out gracefully.');
  };

  const toggleFavourite = (foodId) => {
    if (!user?.id) {
      showToast('Sign in to save favourite foods', 'info');
      return null;
    }
    const res = api.toggleFavourite(user.id, foodId);
    setUser((prev) => (prev ? { ...prev, favourites: res.favourites } : prev));
    showToast(res.message);
    return res.favourites;
  };

  const isFavourite = (foodId) => {
    if (!user?.favourites) return false;
    return user.favourites.includes(foodId);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        loading,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
        refreshProfile,
        toggleFavourite,
        isFavourite,
        toast,
        showToast,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
