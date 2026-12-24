"use client";

import { useApolloClient } from "@apollo/client/react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
} from "react";
import {
  type MeQuery,
  type RegisterInput,
  useLoginMutation,
  useLogoutMutation,
  useMeQuery,
  useRegisterMutation,
} from "@/gql/graphql";
import { setStoredToken } from "@/lib/apollo";

export type AuthUser = NonNullable<MeQuery["me"]>;

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: RegisterInput) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const client = useApolloClient();
  const { data, loading, refetch } = useMeQuery({
    fetchPolicy: "network-only",
    errorPolicy: "ignore",
  });

  const [loginMutation] = useLoginMutation();
  const [registerMutation] = useRegisterMutation();
  const [logoutMutation] = useLogoutMutation();

  const refreshMe = useCallback(async () => {
    try {
      await refetch();
    } catch {
      // ignore unauthenticated / offline errors
    }
  }, [refetch]);

  const login = useCallback(
    async (email: string, password: string) => {
      const result = await loginMutation({
        variables: { input: { email, password } },
      });
      const payload = result.data?.login;
      if (!payload) {
        throw new Error("Login failed.");
      }
      setStoredToken(payload.token);
      await refetch();
      return payload.user;
    },
    [loginMutation, refetch],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      const result = await registerMutation({
        variables: { input },
      });
      const payload = result.data?.register;
      if (!payload) {
        throw new Error("Registration failed.");
      }
      setStoredToken(payload.token);
      await refetch();
      return payload.user;
    },
    [registerMutation, refetch],
  );

  const logout = useCallback(async () => {
    try {
      await logoutMutation();
    } catch {
      // still clear client state
    }
    setStoredToken(null);
    await client.clearStore();
    await refetch();
  }, [client, logoutMutation, refetch]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: data?.me ?? null,
      loading,
      login,
      register,
      logout,
      refreshMe,
    }),
    [data?.me, loading, login, register, logout, refreshMe],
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
