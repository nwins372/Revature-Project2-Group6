// Shares the current user across the app and safely restores sessions from browser storage.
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

// Check whether an unknown value is an object before reading any of its fields.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Confirm saved data has the required user fields and only a string token when one is present.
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

// Copy only public profile fields so extra service data cannot become part of the app's user state.
function sanitizeUser(user: User): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

// Build a new session from the safe user shape and optional token before it is saved.
function sanitizeSession(session: AuthSession): AuthSession {
  return {
    user: sanitizeUser(session.user),
    ...(session.token === undefined ? {} : { token: session.token }),
  };
}

// Remove this app's saved session and report storage errors rather than silently hiding them.
function clearStoredSession(): void {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error("Unable to clear the saved authentication session.", error);
  }
}

// Parse and validate the saved value; discard corrupt data so it cannot break provider startup.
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

// Serialize a sanitized session, which deliberately contains no password.
function saveStoredSession(session: AuthSession): void {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sanitizeSession(session)));
}

// Provide shared auth state and restore any saved session when the app mounts this provider.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // useEffect runs after mounting, so routes can wait while the saved identity is checked.
    let isMounted = true;
    const savedSession = readStoredSession();

    if (!savedSession) {
      setLoading(false);
      return () => {
        isMounted = false;
      };
    }

    const sessionToRestore: AuthSession = savedSession;

    // Ask the service to verify the saved identity, then update state or leave it signed out.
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

        // A temporary service failure does not prove the saved session is invalid.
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

  // Authenticate through the service, store its safe session, and update the shared user state.
  async function login(email: string, password: string): Promise<void> {
    const session = sanitizeSession(await authService.login(email, password));
    saveStoredSession(session);
    setUser(session.user);
  }

  // Sign out locally by clearing both in-memory user state and the saved browser session.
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

// Read the shared auth value and explain clearly when a component lacks the provider.
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }

  return context;
}
