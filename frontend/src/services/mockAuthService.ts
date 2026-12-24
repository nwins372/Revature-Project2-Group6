// Implements local demo authentication with json-server; plaintext passwords here are not secure.
import type { AuthSession, User } from "../types/auth";
import type { AuthService } from "./authService";
import { AuthServiceError, InvalidCredentialsError } from "./authErrors";

interface MockUser extends User {
  password: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";
const USERS_ENDPOINT = `${API_BASE_URL.replace(/\/+$/, "")}/users`;

// Narrow untrusted JSON only when it has every field required by the mock auth flow.
function isMockUser(value: unknown): value is MockUser {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    (typeof record.id === "number" || typeof record.id === "string") &&
    typeof record.name === "string" &&
    typeof record.email === "string" &&
    typeof record.password === "string" &&
    typeof record.role === "string"
  );
}

// Convert a mock record to the public user model and omit its plaintext password.
function toUser(mockUser: MockUser): User {
  return {
    id: mockUser.id,
    name: mockUser.name,
    email: mockUser.email,
    role: mockUser.role,
  };
}

// Query json-server by email and convert transport, HTTP, and malformed-response failures to service errors.
async function getUsersByEmail(email: string): Promise<MockUser[]> {
  const url = new URL(USERS_ENDPOINT);
  url.searchParams.set("email", email);

  let response: Response;
  try {
    response = await fetch(url.toString());
  } catch {
    throw new AuthServiceError(
      "Unable to reach the authentication server. Check your connection and try again."
    );
  }

  if (!response.ok) {
    throw new AuthServiceError(
      `The authentication server returned an error (HTTP ${response.status}). Please try again.`
    );
  }

  let responseData: unknown;
  try {
    responseData = await response.json();
  } catch {
    throw new AuthServiceError("The authentication server returned an invalid response.");
  }

  if (!Array.isArray(responseData) || !responseData.every(isMockUser)) {
    throw new AuthServiceError("The authentication server returned an invalid response.");
  }

  return responseData;
}

export const mockAuthService: AuthService = {
  // Verify the password for the matching email and return a safe session or a credential error.
  async login(email, password): Promise<AuthSession> {
    const users = await getUsersByEmail(email);
    const matchingUser = users.find((user) => user.password === password);

    if (!matchingUser) {
      throw new InvalidCredentialsError();
    }

    return { user: toUser(matchingUser) };
  },

  // Recheck saved identity by ID and email; return null when that account no longer exists.
  async restoreSession(session): Promise<User | null> {
    const users = await getUsersByEmail(session.user.email);
    const matchingUser = users.find(
      (user) => user.id === session.user.id && user.email === session.user.email
    );

    return matchingUser ? toUser(matchingUser) : null;
  },
};
