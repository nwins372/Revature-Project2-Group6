// Checks login redirects and the logged-in/logged-out Navbar states in the routed app.
import "../setupTests";
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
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

describe("authentication integration", () => {
  // Reset storage, mocks, and URL so each route test starts without a saved login.
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    mockedAuthService.restoreSession.mockResolvedValue(null);
    window.history.replaceState(null, "", "/");
  });

  it("redirects protected pages to login and returns to the requested URL after login", async () => {
    window.history.replaceState(null, "", "/checkout?coupon=save#payment");
    mockedAuthService.login.mockResolvedValue(testSession);
    render(<App />);

    expect(await screen.findByRole("heading", { name: "Welcome back" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Checkout" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Cart" })).toBeVisible();

    await userEvent.type(screen.getByLabelText("Email"), "test@example.com");
    await userEvent.type(screen.getByLabelText("Password"), "password123");
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(window.location.pathname + window.location.search + window.location.hash).toBe(
        "/checkout?coupon=save#payment"
      );
    });
    expect(await screen.findByRole("heading", { name: "Checkout" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Logout" })).toBeVisible();
    expect(screen.queryByRole("link", { name: "Login" })).not.toBeInTheDocument();
  });

  it("shows Login while logged out, and Logout (not the user name) after restoring a session", async () => {
    const { unmount } = render(<App />);
    expect(await screen.findByRole("link", { name: "Login" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Cart" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Checkout" })).toBeVisible();
    unmount();

    localStorage.setItem(STORAGE_KEY, JSON.stringify(testSession));
    mockedAuthService.restoreSession.mockResolvedValue(testUser);
    render(<App />);

    expect(await screen.findByRole("button", { name: "Logout" })).toBeVisible();
    expect(screen.queryByRole("link", { name: "Login" })).not.toBeInTheDocument();
    expect(screen.queryByText("Test User")).not.toBeInTheDocument();
  });
});
