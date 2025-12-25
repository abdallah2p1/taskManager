import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useLocation } from "wouter";

interface User {
  name: string;
  role: 'Admin' | 'User';
}

interface AuthContextValue {
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const LS_TOKEN_KEY = "pm_token";
const LS_USER_KEY = "pm_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(LS_TOKEN_KEY));
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem(LS_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [, setLocation] = useLocation();

  // keep localStorage in sync
  useEffect(() => {
    if (token) {
      localStorage.setItem(LS_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(LS_TOKEN_KEY);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(LS_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LS_USER_KEY);
    }
  }, [user]);

  // simulate initial auth check
  useEffect(() => {
    const t = setTimeout(() => {
      setIsLoading(false);
    }, 200);
    return () => clearTimeout(t);
  }, []);

  const login = async (email: string, _password: string) => {
    // simulate network latency
    await new Promise((r) => setTimeout(r, 400));
    // generate mock token
    const mockToken = btoa(email + Date.now());
    setToken(mockToken);
    // simple mock user derivation: name from email, role if contains "admin"
    const name = email.split('@')[0];
    const role = email.toLowerCase().includes('admin') ? 'Admin' : 'User';
    setUser({ name: name.charAt(0).toUpperCase() + name.slice(1), role });
    setLocation("/");
  };

  const signup = async (_name: string, email: string, _password: string) => {
    // simulate network latency
    await new Promise((r) => setTimeout(r, 400));
    // same as login for mock
    const mockToken = btoa(email + Date.now());
    setToken(mockToken);
    const name = email.split('@')[0];
    const role = email.toLowerCase().includes('admin') ? 'Admin' : 'User';
    setUser({ name: name.charAt(0).toUpperCase() + name.slice(1), role });
    setLocation("/");
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    // clear any session-like data beyond token/user if needed
    try {
      // keep this conservative: only remove our app keys
      localStorage.removeItem(LS_TOKEN_KEY);
      localStorage.removeItem(LS_USER_KEY);
    } catch (e) {
      // ignore
    }
    setLocation("/login");
  };

  const value: AuthContextValue = {
    isAuthenticated: Boolean(token),
    token,
    user,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
