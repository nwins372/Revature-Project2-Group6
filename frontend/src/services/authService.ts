import { mockAuthService } from "./mockAuthService";
import type { AuthSession, User } from "../types/auth";

export interface AuthService {
  login(email: string, password: string): Promise<AuthSession>;
  restoreSession(session: AuthSession): Promise<User | null>;
}

// Keep the implementation choice here so the UI and context depend only on this contract.
export const authService: AuthService = mockAuthService;
