"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { graphqlRequest, setStoredToken } from "@/lib/graphql";
import {
  LOGIN_MUTATION,
  LOGOUT_MUTATION,
  ME_QUERY,
  REGISTER_MUTATION,
} from "@/lib/queries";
import type { AuthPayload, User } from "@/lib/types";

interface RegisterParams {
  email: string;
  password: string;
  username: string;
  displayName: string;
  bio?: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (params: RegisterParams) => Promise<User>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshMe = useCallback(async () => {
    try {
      const data = await graphqlRequest<{ me: User | null }>(ME_QUERY);
      setUser(data.me);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  const login = useCallback(async (email: string, password: string) => {
    const data = await graphqlRequest<{ login: AuthPayload }>(LOGIN_MUTATION, {
      input: { email, password },
    });
    setStoredToken(data.login.token);
    setUser(data.login.user);
    return data.login.user;
  }, []);

  const register = useCallback(async (params: RegisterParams) => {
    const data = await graphqlRequest<{ register: AuthPayload }>(
      REGISTER_MUTATION,
      { input: params },
    );
    setStoredToken(data.register.token);
    setUser(data.register.user);
    return data.register.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await graphqlRequest<{ logout: boolean }>(LOGOUT_MUTATION);
    } catch {
      // still clear client state
    }
    setStoredToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, refreshMe }),
    [user, loading, login, register, logout, refreshMe],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
