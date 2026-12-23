export class InvalidCredentialsError extends Error {
  constructor() {
    super("The email or password is incorrect.");
    this.name = "InvalidCredentialsError";
  }
}

export class AuthServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthServiceError";
  }
}
