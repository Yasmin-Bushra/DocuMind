import { useEffect, useState, type ReactNode } from 'react';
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

type StoredSession = {
  user: AuthUser;
  remember: boolean;
  expiresAt: number;
};

const ACCOUNTS_KEY = 'dm_accounts';
const SESSION_KEY = 'dm_session';
const PENDING_KEY = 'dm_pending_signup';
const RESET_KEY = 'dm_reset_email';

const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
const REMEMBERED_SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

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

function clearStoredSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage unavailable.
  }
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage unavailable.
  }
}

function persistSession(session: StoredSession) {
  clearStoredSession();
  try {
    const storage = session.remember
      ? window.localStorage
      : window.sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Storage unavailable — keep the in-memory state.
  }
}

function readSessionFromStorage(storage: Storage): {
  session: StoredSession | null;
  expired: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(SESSION_KEY);
  } catch {
    return { session: null, expired: false };
  }
  if (!raw) return { session: null, expired: false };

  try {
    const parsed = JSON.parse(raw) as Partial<StoredSession> | null;
    if (
      parsed &&
      typeof parsed.expiresAt === 'number' &&
      parsed.user &&
      typeof parsed.user.name === 'string' &&
      typeof parsed.user.email === 'string'
    ) {
      if (parsed.expiresAt > Date.now()) {
        return {
          session: {
            user: { name: parsed.user.name, email: parsed.user.email },
            remember: Boolean(parsed.remember),
            expiresAt: parsed.expiresAt,
          },
          expired: false,
        };
      }
    }

    // Invalid or expired session — remove it so login is required.
    clearStoredSession();
    return { session: null, expired: true };
  } catch {
    clearStoredSession();
    return { session: null, expired: true };
  }
}

function loadStoredSession(): {
  session: StoredSession | null;
  expired: boolean;
} {
  const fromLocal = readSessionFromStorage(window.localStorage);
  if (fromLocal.session) return fromLocal;

  const fromSession = readSessionFromStorage(window.sessionStorage);
  if (fromSession.session) return fromSession;

  return { session: null, expired: fromLocal.expired || fromSession.expired };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const stored = readJson<Account[] | null>(ACCOUNTS_KEY, null);
    if (stored && Array.isArray(stored)) return stored;
    writeJson(ACCOUNTS_KEY, defaultAccounts);
    return defaultAccounts;
  });
  const [initialSession] = useState(() => loadStoredSession());
  const [session, setSession] = useState<StoredSession | null>(
    initialSession.session,
  );
  const [sessionExpired, setSessionExpired] = useState(initialSession.expired);
  const [pending, setPending] = useState<PendingSignUp | null>(() =>
    readJson<PendingSignUp | null>(PENDING_KEY, null),
  );
  const [resetEmail, setResetEmail] = useState<string>(() =>
    readJson<string>(RESET_KEY, ''),
  );

  const user = session?.user ?? null;

  useEffect(() => {
    if (!session) return;

    function expireSession() {
      clearStoredSession();
      setSession(null);
      setSessionExpired(true);
    }

    const { expiresAt } = session;
    const remaining = expiresAt - Date.now();
    if (remaining <= 0) {
      expireSession();
      return;
    }

    const timer = window.setTimeout(expireSession, remaining);

    function handleVisibilityChange() {
      if (
        document.visibilityState === 'visible' &&
        expiresAt <= Date.now()
      ) {
        expireSession();
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [session]);

  function startSession(nextUser: AuthUser, remember: boolean) {
    const nextSession: StoredSession = {
      user: nextUser,
      remember,
      expiresAt:
        Date.now() +
        (remember ? REMEMBERED_SESSION_DURATION_MS : SESSION_DURATION_MS),
    };
    persistSession(nextSession);
    setSession(nextSession);
    setSessionExpired(false);
  }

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

  function signIn(
    email: string,
    password: string,
    remember = false,
  ): AuthResult {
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
    startSession(nextUser, remember);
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
    startSession(nextUser, false);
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


function updateProfile(name: string, email: string): AuthResult {
  if (!session) {
    return { ok: false, error: 'You must be signed in to update your profile.' };
  }

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedName || !normalizedEmail) {
    return { ok: false, error: 'Name and email are required.' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const emailTaken = accounts.some(
    (account) =>
      account.email.toLowerCase() === normalizedEmail &&
      account.email.toLowerCase() !== session.user.email.toLowerCase(),
  );

  if (emailTaken) {
    return { ok: false, error: 'This email address is already in use.' };
  }

  const updatedUser: AuthUser = {
    name: normalizedName,
    email: normalizedEmail,
  };

  const updatedAccounts = accounts.map((account) =>
    account.email.toLowerCase() === session.user.email.toLowerCase()
      ? { ...account, ...updatedUser }
      : account,
  );

  persistAccounts(updatedAccounts);

  const updatedSession = {
    ...session,
    user: updatedUser,
  };

  persistSession(updatedSession);
  setSession(updatedSession);

  return { ok: true };
}


  function signOut() {
    clearStoredSession();
    setSession(null);
    setSessionExpired(false);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        sessionExpired,
        pendingEmail: pending?.email ?? '',
        resetEmail,
        signUp,
        signIn,
        completeVerification,
        setPendingEmail,
        requestReset,
        resetPassword,
         updateProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
