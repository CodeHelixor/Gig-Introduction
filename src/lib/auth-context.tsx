"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { decodeGoogleJwt, type GoogleJwtPayload } from "./decode-jwt";

export type AuthUser = {
  sub: string;
  email: string;
  name: string;
  picture?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  signInWithCredential: (credential: string) => void;
  signOut: () => void;
};

const STORAGE_KEY = "gigflow_auth";

const AuthContext = createContext<AuthContextValue | null>(null);

function payloadToUser(payload: GoogleJwtPayload): AuthUser | null {
  if (!payload.email || !payload.sub) return null;
  return {
    sub: payload.sub,
    email: payload.email,
    name: payload.name || payload.given_name || payload.email.split("@")[0],
    picture: payload.picture,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as AuthUser);
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    }
    setIsLoading(false);
  }, []);

  const signInWithCredential = useCallback((credential: string) => {
    const payload = decodeGoogleJwt(credential);
    if (!payload) return;
    const next = payloadToUser(payload);
    if (!next) return;
    setUser(next);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, signInWithCredential, signOut }),
    [user, isLoading, signInWithCredential, signOut],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
