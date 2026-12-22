import { createContext, useContext, useState, type ReactNode } from 'react';
import type { PatientProfile } from '../types/medication';
import { INITIAL_PROFILE } from '../data/mockMedications';

/**
 * Development toggle:
 * Set to `true` to start signed in and show "Open App" immediately.
 * Set to `false` to test the signed-out marketing view & Sign In / Sign Up flow.
 */
export const DEV_IS_SIGNED_IN = false;

interface AuthContextValue {
  isSignedIn: boolean;
  user: PatientProfile | null;
  signIn: (email: string) => void;
  signUp: (profile: PatientProfile) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isSignedIn, setIsSignedIn] = useState<boolean>(DEV_IS_SIGNED_IN);
  const [user, setUser] = useState<PatientProfile | null>(
    DEV_IS_SIGNED_IN ? INITIAL_PROFILE : null,
  );

  const signIn = (email: string) => {
    setUser({
      ...INITIAL_PROFILE,
      email: email.trim() || INITIAL_PROFILE.email,
    });
    setIsSignedIn(true);
  };

  const signUp = (profile: PatientProfile) => {
    setUser(profile);
    setIsSignedIn(true);
  };

  const signOut = () => {
    setIsSignedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isSignedIn, user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
