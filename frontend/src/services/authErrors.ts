// Provides shared error types so every authentication backend reports failures consistently.
export class InvalidCredentialsError extends Error {
  // Give invalid logins a distinct type so the form can show a clear, safe message.
  constructor() {
    super("The email or password is incorrect.");
    this.name = "InvalidCredentialsError";
  }
}

export class AuthServiceError extends Error {
  // Preserve a separate error type for connectivity, server, and response failures.
  constructor(message: string) {
    super(message);
    this.name = "AuthServiceError";
  }
}
