import {
  createContext,
  useState,
  useContext,
  type ReactNode,
} from 'react';
import {
  AuthContext,
  type AuthResult,
  type AuthUser,
} from './useAuth';

type Account = AuthUser & {
  password: string;
  verified: boolean;
};

type PendingSignUp = {
  name: string;
  email: string;
  password: string;
};

const ACCOUNTS_KEY = 'dm_accounts';
const SESSION_KEY = 'dm_session';
const PENDING_KEY = 'dm_pending_signup';
const RESET_KEY = 'dm_reset_email';

const defaultAccounts: Account[] = [
  {
    name: 'Yasmin Bushra',
    email: 'yasmin@gmail.com',
    password: 'DocuMind123!',
    verified: true,
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable — keep the in-memory state.
  }
}

function removeKey(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable — keep the in-memory state.
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const stored = readJson<Account[] | null>(ACCOUNTS_KEY, null);
    if (stored && Array.isArray(stored)) return stored;
    writeJson(ACCOUNTS_KEY, defaultAccounts);
    return defaultAccounts;
  });
  const [user, setUser] = useState<AuthUser | null>(() =>
    readJson<AuthUser | null>(SESSION_KEY, null),
  );
  const [pending, setPending] = useState<PendingSignUp | null>(() =>
    readJson<PendingSignUp | null>(PENDING_KEY, null),
  );
  const [resetEmail, setResetEmail] = useState<string>(() =>
    readJson<string>(RESET_KEY, ''),
  );

  function persistAccounts(next: Account[]) {
    setAccounts(next);
    writeJson(ACCOUNTS_KEY, next);
  }

  function signUp(name: string, email: string, password: string): AuthResult {
    const normalized = email.trim().toLowerCase();
    if (accounts.some((account) => account.email.toLowerCase() === normalized)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const nextPending = { name: name.trim(), email: normalized, password };
    setPending(nextPending);
    writeJson(PENDING_KEY, nextPending);
    return { ok: true };
  }

  function signIn(email: string, password: string): AuthResult {
    const normalized = email.trim().toLowerCase();
    const account = accounts.find((item) => item.email.toLowerCase() === normalized);

    if (!account || account.password !== password) {
      return { ok: false, error: 'Incorrect email or password. Please try again.' };
    }

    if (!account.verified) {
      const nextPending = {
        name: account.name,
        email: account.email,
        password: account.password,
      };
      setPending(nextPending);
      writeJson(PENDING_KEY, nextPending);
      return {
        ok: false,
        error: 'Please verify your email address before signing in.',
      };
    }

    const nextUser = { name: account.name, email: account.email };
    setUser(nextUser);
    writeJson(SESSION_KEY, nextUser);
    return { ok: true };
  }

  function completeVerification(): AuthUser | null {
    if (!pending) return null;

    const normalized = pending.email.toLowerCase();
    const existing = accounts.some(
      (account) => account.email.toLowerCase() === normalized,
    );
    if (!existing) {
      persistAccounts([
        ...accounts,
        {
          name: pending.name,
          email: normalized,
          password: pending.password,
          verified: true,
        },
      ]);
    } else {
      persistAccounts(
        accounts.map((account) =>
          account.email.toLowerCase() === normalized
            ? { ...account, verified: true }
            : account,
        ),
      );
    }

    const nextUser = { name: pending.name, email: normalized };
    setPending(null);
    removeKey(PENDING_KEY);
    setUser(nextUser);
    writeJson(SESSION_KEY, nextUser);
    return nextUser;
  }

  function setPendingEmail(email: string) {
    const next = pending
      ? { ...pending, email: email.trim().toLowerCase() }
      : { name: '', email: email.trim().toLowerCase(), password: '' };
    setPending(next);
    writeJson(PENDING_KEY, next);
  }

  function requestReset(email: string) {
    const normalized = email.trim().toLowerCase();
    setResetEmail(normalized);
    writeJson(RESET_KEY, normalized);
  }

  function resetPassword(newPassword: string) {
    const normalized = resetEmail.trim().toLowerCase();
    if (normalized) {
      persistAccounts(
        accounts.map((account) =>
          account.email.toLowerCase() === normalized
            ? { ...account, password: newPassword }
            : account,
        ),
      );
    }
    setResetEmail('');
    removeKey(RESET_KEY);
  }

  function signOut() {
    setUser(null);
    removeKey(SESSION_KEY);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        pendingEmail: pending?.email ?? '',
        resetEmail,
        signUp,
        signIn,
        completeVerification,
        setPendingEmail,
        requestReset,
        resetPassword,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
