import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type Role = 'patient' | 'doctor' | 'admin' | null;

type AuthState = {
  user: {
    id: string;
    name: string;
    role: Role;
    email: string;
  } | null;
  accessToken: string | null;
};

type AuthContextValue = AuthState & {
  login: (payload: AuthState) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'shapts-auth';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({ user: null, accessToken: null });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setState(JSON.parse(saved));
    }
  }, []);

  const login = (payload: AuthState) => {
    setState(payload);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  };

  const logout = () => {
    setState({ user: null, accessToken: null });
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>{children}</AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};

export default AuthProvider;

