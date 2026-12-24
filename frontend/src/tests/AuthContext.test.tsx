// Checks context login/logout, session restoration, and storage behavior during failures.
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { AuthServiceError } from "../services/authErrors";
import { authService } from "../services/authService";
import type { AuthService } from "../services/authService";
import type { AuthSession, User } from "../types/auth";

jest.mock("../services/authService", () => ({
  authService: {
    login: jest.fn(),
    restoreSession: jest.fn(),
  },
}));

const mockedAuthService = authService as jest.Mocked<AuthService>;
const testUser: User = {
  id: 1,
  name: "Test User",
  email: "test@example.com",
  role: "USER",
};
const testSession: AuthSession = { user: testUser };
const STORAGE_KEY = "foodiehub_auth_session";

// Display auth state and expose login/logout buttons so provider behavior can be tested through UI.
function AuthControls() {
  const { user, loading, login, logout } = useAuth();

  return (
    <div>
      <div>{loading ? "Loading" : user ? user.name : "Logged out"}</div>
      <button onClick={() => void login("test@example.com", "password123")}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

// Render the test controls under AuthProvider, which is required for useAuth to work.
function renderAuthProvider() {
  return render(
    <AuthProvider>
      <AuthControls />
    </AuthProvider>
  );
}

describe("AuthContext", () => {
  // Check login/logout persistence and restoration outcomes for valid, stale, and unreachable sessions.
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    mockedAuthService.restoreSession.mockResolvedValue(null);
  });

  it("logs in and stores a password-free session", async () => {
    mockedAuthService.login.mockResolvedValue(testSession);
    renderAuthProvider();

    fireEvent.click(await screen.findByRole("button", { name: "Login" }));

    expect(await screen.findByText("Test User")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")).toEqual(testSession);
    expect(localStorage.getItem(STORAGE_KEY)).not.toContain("password");
  });

  it("logs out and clears the stored session", async () => {
    mockedAuthService.login.mockResolvedValue(testSession);
    renderAuthProvider();
    fireEvent.click(await screen.findByRole("button", { name: "Login" }));
    await screen.findByText("Test User");

    fireEvent.click(screen.getByRole("button", { name: "Logout" }));

    expect(screen.getByText("Logged out")).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("restores a saved session from storage", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testSession));
    mockedAuthService.restoreSession.mockResolvedValue(testUser);
    renderAuthProvider();

    expect(await screen.findByText("Test User")).toBeInTheDocument();
    expect(mockedAuthService.restoreSession).toHaveBeenCalledWith(testSession);
  });

  it("clears a saved session that the service confirms is no longer valid", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testSession));
    mockedAuthService.restoreSession.mockResolvedValue(null);
    renderAuthProvider();

    expect(await screen.findByText("Logged out")).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("finishes loading but keeps the saved session when restoration cannot reach the service", async () => {
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => undefined);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(testSession));
    mockedAuthService.restoreSession.mockRejectedValue(
      new AuthServiceError("Server unavailable")
    );
    renderAuthProvider();

    expect(await screen.findByText("Logged out")).toBeInTheDocument();
    await waitFor(() => {
      expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(testSession));
    });
    consoleError.mockRestore();
  });
});
