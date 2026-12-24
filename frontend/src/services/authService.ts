// Keeps callers backend-independent by exposing one contract and choosing its implementation here.
import { mockAuthService } from "./mockAuthService";
import type { AuthSession, User } from "../types/auth";

export interface AuthService {
  // Returns an authenticated session after the selected backend verifies credentials.
  login(email: string, password: string): Promise<AuthSession>;
  // Rechecks a saved session and returns null when the backend no longer recognizes its user.
  restoreSession(session: AuthSession): Promise<User | null>;
}

export const authService: AuthService = mockAuthService;
