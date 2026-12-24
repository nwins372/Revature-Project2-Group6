// Checks login form validation, submission, busy state, and user-facing error messages.
import "@testing-library/jest-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider } from "../context/AuthContext";
import { AuthServiceError, InvalidCredentialsError } from "../services/authErrors";
import { authService } from "../services/authService";
import type { AuthService } from "../services/authService";
import type { AuthSession } from "../types/auth";
import LoginForm from "../components/auth/LoginForm";

jest.mock("../services/authService", () => ({
  authService: {
    login: jest.fn(),
    restoreSession: jest.fn(),
  },
}));

const mockedAuthService = authService as jest.Mocked<AuthService>;
const testSession: AuthSession = {
  user: {
    id: 1,
    name: "Test User",
    email: "test@example.com",
    role: "USER",
  },
};

// Render the form with its required provider and return the callback used to check success.
function renderLoginForm(onLoginSuccess = jest.fn()) {
  return {
    onLoginSuccess,
    ...render(
      <AuthProvider>
        <LoginForm onLoginSuccess={onLoginSuccess} />
      </AuthProvider>
    ),
  };
}

// Fill both fields and submit an email with spaces to exercise normalization and login submission.
async function submitValidCredentials() {
  await userEvent.type(await screen.findByLabelText("Email"), " test@example.com ");
  await userEvent.type(screen.getByLabelText("Password"), "password123");
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

describe("LoginForm", () => {
  // Check required-field feedback, successful normalized submission, errors, and pending-submit protection.
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
    mockedAuthService.restoreSession.mockResolvedValue(null);
  });

  it("validates the email and password before calling login", async () => {
    renderLoginForm();

    fireEvent.click(await screen.findByRole("button", { name: "Sign in" }));

    expect(screen.getByText("Enter your email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter your password.")).toBeInTheDocument();
    expect(mockedAuthService.login).not.toHaveBeenCalled();
  });

  it("trims email, submits credentials, and signals success", async () => {
    const onLoginSuccess = jest.fn();
    mockedAuthService.login.mockResolvedValue(testSession);
    renderLoginForm(onLoginSuccess);

    await submitValidCredentials();

    await waitFor(() => {
      expect(mockedAuthService.login).toHaveBeenCalledWith(
        "test@example.com",
        "password123"
      );
      expect(onLoginSuccess).toHaveBeenCalledTimes(1);
    });
  });

  it.each([
    [new InvalidCredentialsError(), "The email or password is incorrect."],
    [new AuthServiceError("The authentication server is unavailable."), "The authentication server is unavailable."],
    [new Error("Unexpected failure"), "An unexpected error occurred. Please try again."],
  ])("shows an appropriate error for failed login", async (error, message) => {
    const consoleError = jest.spyOn(console, "error").mockImplementation(() => undefined);
    mockedAuthService.login.mockRejectedValue(error);
    renderLoginForm();

    await submitValidCredentials();

    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    consoleError.mockRestore();
  });

  it("disables submit while login is pending and avoids duplicate requests", async () => {
    let resolveLogin: ((session: AuthSession) => void) | undefined;
    mockedAuthService.login.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveLogin = resolve;
        })
    );
    renderLoginForm();
    await userEvent.type(await screen.findByLabelText("Email"), "test@example.com");
    await userEvent.type(screen.getByLabelText("Password"), "password123");
    const submitButton = screen.getByRole("button", { name: "Sign in" });

    fireEvent.click(submitButton);

    expect(await screen.findByRole("button", { name: "Signing in..." })).toBeDisabled();
    fireEvent.click(submitButton);
    expect(mockedAuthService.login).toHaveBeenCalledTimes(1);

    resolveLogin?.(testSession);
    await waitFor(() => expect(submitButton).not.toBeDisabled());
  });
});
