// Checks that the mock service returns safe user data and distinguishes auth/server failures.
import { AuthServiceError, InvalidCredentialsError } from "../services/authErrors";
import { mockAuthService } from "../services/mockAuthService";

const mockUser = {
  id: 1,
  name: "Test User",
  email: "test@example.com",
  password: "password123",
  role: "USER",
};

// Create the response fields the service reads so each test can simulate a chosen API outcome.
function responseWith(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: jest.fn().mockResolvedValue(body),
  } as unknown as Response;
}

describe("mockAuthService", () => {
  // Verify a successful sanitized lookup and distinct credential, network, and HTTP failures.
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it("logs in by email and returns a user without the password", async () => {
    jest.mocked(global.fetch).mockResolvedValue(responseWith([mockUser]));

    await expect(mockAuthService.login("test@example.com", "password123")).resolves.toEqual({
      user: {
        id: 1,
        name: "Test User",
        email: "test@example.com",
        role: "USER",
      },
    });

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:3001/users?email=test%40example.com"
    );
  });

  it("rejects an incorrect password with the credential error", async () => {
    jest.mocked(global.fetch).mockResolvedValue(responseWith([mockUser]));

    await expect(mockAuthService.login("test@example.com", "incorrect")).rejects.toThrow(
      InvalidCredentialsError
    );
  });

  it("rejects an unknown email with the credential error", async () => {
    jest.mocked(global.fetch).mockResolvedValue(responseWith([]));

    await expect(mockAuthService.login("unknown@example.com", "password123")).rejects.toThrow(
      InvalidCredentialsError
    );
  });

  it("reports network failures separately from invalid credentials", async () => {
    jest.mocked(global.fetch).mockRejectedValue(new TypeError("Network unavailable"));

    await expect(mockAuthService.login("test@example.com", "password123")).rejects.toThrow(
      AuthServiceError
    );
    await expect(mockAuthService.login("test@example.com", "password123")).rejects.toThrow(
      "Unable to reach the authentication server"
    );
  });

  it("reports HTTP server failures with their status", async () => {
    jest.mocked(global.fetch).mockResolvedValue(responseWith({}, 503));

    await expect(mockAuthService.login("test@example.com", "password123")).rejects.toThrow(
      "HTTP 503"
    );
  });
});
