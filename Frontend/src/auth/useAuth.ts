
import { createContext, useContext } from 'react';

export type AuthUser = {
  name: string;
  email: string;
};

export type AuthResult = { ok: true } | { ok: false; error: string };

export type AuthContextValue = {
  user: AuthUser | null;
  sessionExpired: boolean;
  pendingEmail: string;
  resetEmail: string;
  signUp: (name: string, email: string, password: string) => AuthResult;
  signIn: (email: string, password: string, remember?: boolean) => AuthResult;
  completeVerification: () => AuthUser | null;
  setPendingEmail: (email: string) => void;
  requestReset: (email: string) => void;
  resetPassword: (newPassword: string) => void;
  updateProfile: (name: string, email: string) => AuthResult;
  signOut: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
