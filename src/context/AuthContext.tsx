import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string, rememberMe?: boolean) => Promise<boolean>;
  signup: (
    name: string,
    email: string,
    pass: string,
    mobileNumber?: string,
    villageCity?: string,
    avatarId?: string,
    preferredLanguage?: string
  ) => Promise<boolean>;
  logout: () => void;
  updateUser: (fields: Partial<UserProfile>) => Promise<void>;
  deleteAccount: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_KEY = 'translify_user';
const TOKEN_KEY = 'translify_token';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const API_BASE = `${API_BASE_URL}/auth`;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const storedLocal = localStorage.getItem(USER_KEY);
      if (storedLocal) return JSON.parse(storedLocal);
      const storedSession = sessionStorage.getItem(USER_KEY);
      if (storedSession) return JSON.parse(storedSession);
    } catch {
      // Storage error
    }
    return null;
  });

  // Verify JWT Token with Backend on startup
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
    if (token) {
      fetch(`${API_BASE}/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => {
          if (!res.ok) {
            logout();
          } else {
            return res.json();
          }
        })
        .then((data) => {
          if (data && data.user) {
            setUser(data.user);
            const storage = localStorage.getItem(USER_KEY) ? localStorage : sessionStorage;
            storage.setItem(USER_KEY, JSON.stringify(data.user));
          }
        })
        .catch(() => {
          logout();
        });
    }
  }, []);

  const login = async (email: string, pass: string, rememberMe: boolean = true): Promise<boolean> => {
    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });

    const data = await response.json();

    if (!response.ok || !data.token || !data.user) {
      throw new Error(data.error || 'Authentication failed. Please check your email and password.');
    }

    const fetchedUser: UserProfile = {
      id: data.user.id || data.user._id,
      name: data.user.name,
      email: data.user.email,
      mobileNumber: data.user.mobileNumber || '',
      villageCity: data.user.villageCity || '',
      preferredLanguage: data.user.preferredLanguage || 'es',
      avatarId: data.user.avatarId || 'm1',
      isFirstLogin: data.user.isFirstLogin ?? false,
      joinedDate: data.user.createdAt || new Date().toISOString(),
      role: data.user.role || 'user',
      tier: data.user.tier || 'Pro',
      wordsTranslated: data.user.wordsTranslated || 0,
      imagesProcessed: data.user.imagesProcessed || 0,
      voiceMinutes: data.user.voiceMinutes || 0,
      documentsProcessed: data.user.documentsProcessed || 0,
    };

    setUser(fetchedUser);
    const storage = rememberMe ? localStorage : sessionStorage;
    storage.setItem(USER_KEY, JSON.stringify(fetchedUser));
    storage.setItem(TOKEN_KEY, data.token);

    return true;
  };

  const signup = async (
    name: string,
    email: string,
    pass: string,
    mobileNumber: string = '',
    villageCity: string = '',
    avatarId: string = 'm1',
    preferredLanguage: string = 'es'
  ): Promise<boolean> => {
    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password: pass, mobileNumber, villageCity, avatarId, preferredLanguage })
    });

    const data = await response.json();

    if (!response.ok || !data.token || !data.user) {
      throw new Error(data.error || 'Registration failed. Could not create account in MongoDB.');
    }

    const newUser: UserProfile = {
      id: data.user.id || data.user._id,
      name: data.user.name,
      email: data.user.email,
      mobileNumber: data.user.mobileNumber || mobileNumber,
      villageCity: data.user.villageCity || villageCity,
      avatarId: data.user.avatarId || avatarId,
      preferredLanguage: data.user.preferredLanguage || preferredLanguage,
      isFirstLogin: true,
      joinedDate: data.user.createdAt || new Date().toISOString(),
      role: data.user.role || 'user',
      tier: data.user.tier || 'Pro',
      wordsTranslated: 0,
      imagesProcessed: 0,
      voiceMinutes: 0,
      documentsProcessed: 0,
    };

    setUser(newUser);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    localStorage.setItem(TOKEN_KEY, data.token);

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  };

  const updateUser = async (fields: Partial<UserProfile>) => {
    if (!user) return;
    const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

    try {
      const response = await fetch(`${API_BASE}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ userId: user.id, ...fields })
      });
      const data = await response.json();
      if (data && data.user) {
        setUser(data.user);
        const storage = localStorage.getItem(USER_KEY) ? localStorage : sessionStorage;
        storage.setItem(USER_KEY, JSON.stringify(data.user));
        return;
      }
    } catch {
      // API error
    }

    const updated = { ...user, ...fields };
    setUser(updated);
    if (localStorage.getItem(USER_KEY)) {
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
    } else {
      sessionStorage.setItem(USER_KEY, JSON.stringify(updated));
    }
  };

  const deleteAccount = async (): Promise<boolean> => {
    if (!user) return false;
    const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

    try {
      const response = await fetch(`${API_BASE}/account`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ userId: user.id })
      });

      if (response.ok) {
        logout();
        return true;
      }
    } catch {
      // Delete account error
    }
    logout();
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateUser, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
