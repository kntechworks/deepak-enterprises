"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, firebaseConfigured, friendlyFirebaseError } from "@/lib/firebase";
import type { ShopUser } from "@/lib/types";

type AuthValue = {
  configured: boolean;
  ready: boolean;
  user: ShopUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOutShop: () => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ShopUser | null>(null);
  const [ready, setReady] = useState(false);
  const configured = firebaseConfigured();

  useEffect(() => {
    const client = auth();
    if (!client) {
      setReady(true);
      return;
    }
    return onAuthStateChanged(client, (next) => {
      setUser(next ? { uid: next.uid, email: next.email } : null);
      setReady(true);
    });
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      configured,
      ready,
      user,
      async signIn(email: string, password: string) {
        const client = auth();
        if (!client) throw new Error("Add the Firebase web config in .env.local first.");
        try {
          await signInWithEmailAndPassword(client, email.trim(), password);
        } catch (error) {
          throw new Error(friendlyFirebaseError(error));
        }
      },
      async signOutShop() {
        const client = auth();
        if (!client) return;
        await signOut(client);
      },
    }),
    [configured, ready, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
