import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

interface AppUser {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  name?: string;
}

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  login: (data: { token: string, user: AppUser }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('ink-echo-user');
    const token = localStorage.getItem('ink-echo-token');
    
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
      // Set axios default header for subsequent requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    setLoading(false);
  }, []);

  const login = (data: { token: string, user: AppUser }) => {
    setUser(data.user);
    localStorage.setItem('ink-echo-user', JSON.stringify(data.user));
    localStorage.setItem('ink-echo-token', data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ink-echo-user');
    localStorage.removeItem('ink-echo-token');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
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
