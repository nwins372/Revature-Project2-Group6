import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AuthSession, User } from "../types/auth";
import { authService } from "../services/authService.ts";
import { AuthServiceError } from "../services/authErrors.ts";

const AUTH_STORAGE_KEY = "foodiehub_auth_session";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAuthSession(value: unknown): value is AuthSession {
  if (!isRecord(value) || !isRecord(value.user)) {
    return false;
  }

  const user = value.user;
  const isValidId =
    (typeof user.id === "number" && Number.isFinite(user.id)) ||
    typeof user.id === "string";

  return (
    isValidId &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    typeof user.role === "string" &&
    (value.token === undefined || typeof value.token === "string")
  );
}

function sanitizeUser(user: User): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

function sanitizeSession(session: AuthSession): AuthSession {
  return {
    user: sanitizeUser(session.user),
    ...(session.token === undefined ? {} : { token: session.token }),
  };
}

function clearStoredSession(): void {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error("Unable to clear the saved authentication session.", error);
  }
}

function readStoredSession(): AuthSession | null {
  let serializedSession: string | null;

  try {
    serializedSession = window.localStorage.getItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error("Unable to read the saved authentication session.", error);
    return null;
  }

  if (serializedSession === null) {
    return null;
  }

  let parsedSession: unknown;
  try {
    parsedSession = JSON.parse(serializedSession) as unknown;
  } catch {
    clearStoredSession();
    return null;
  }

  if (!isAuthSession(parsedSession)) {
    clearStoredSession();
    return null;
  }

  return sanitizeSession(parsedSession);
}

function saveStoredSession(session: AuthSession): void {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sanitizeSession(session)));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const savedSession = readStoredSession();

    if (!savedSession) {
      setLoading(false);
      return () => {
        isMounted = false;
      };
    }

    const sessionToRestore: AuthSession = savedSession;

    async function restoreSavedSession() {
      try {
        const restoredUser = await authService.restoreSession(sessionToRestore);

        if (!isMounted) {
          return;
        }

        if (restoredUser === null) {
          clearStoredSession();
          setUser(null);
          return;
        }

        const restoredSession = {
          ...sessionToRestore,
          user: sanitizeUser(restoredUser),
        };
        setUser(restoredSession.user);

        try {
          saveStoredSession(restoredSession);
        } catch (error) {
          console.error("Unable to update the saved authentication session.", error);
        }
      } catch (error) {
        if (!(error instanceof AuthServiceError)) {
          throw error;
        }

        console.error("Unable to restore the saved authentication session.", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void restoreSavedSession();

    return () => {
      isMounted = false;
    };
  }, []);

  async function login(email: string, password: string): Promise<void> {
    const session = sanitizeSession(await authService.login(email, password));
    saveStoredSession(session);
    setUser(session.user);
  }

  function logout(): void {
    setUser(null);
    clearStoredSession();
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
