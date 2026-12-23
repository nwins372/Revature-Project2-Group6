import { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  AuthServiceError,
  InvalidCredentialsError,
} from "../../services/authErrors";
import "../../styles/Login.css";

interface LoginFormProps {
  onLoginSuccess: () => void;
}

interface ValidationErrors {
  email: string;
  password: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({
    email: "",
    password: "",
  });
  const [formError, setFormError] = useState("");
  const isBusy = isSubmitting || loading;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isBusy) {
      return;
    }

    const trimmedEmail = email.trim();
    setEmail(trimmedEmail);
    setFormError("");

    const nextErrors: ValidationErrors = {
      email: "",
      password: "",
    };

    if (!trimmedEmail) {
      nextErrors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Enter your password.";
    }

    setValidationErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setIsSubmitting(true);
    try {
      await login(trimmedEmail, password);
    } catch (error) {
      if (error instanceof InvalidCredentialsError || error instanceof AuthServiceError) {
        setFormError(error.message);
      } else {
        console.error("Unexpected error while signing in.", error);
        setFormError("An unexpected error occurred. Please try again.");
      }
      return;
    } finally {
      setIsSubmitting(false);
    }

    onLoginSuccess();
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {formError && (
        <div className="alert alert-danger" role="alert">
          {formError}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label" htmlFor="login-email">
          Email
        </label>
        <input
          className={`form-control${validationErrors.email ? " is-invalid" : ""}`}
          id="login-email"
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(validationErrors.email)}
          aria-describedby={validationErrors.email ? "login-email-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setValidationErrors((current) => ({ ...current, email: "" }));
            setFormError("");
          }}
        />
        {validationErrors.email && (
          <div className="invalid-feedback" id="login-email-error">
            {validationErrors.email}
          </div>
        )}
      </div>

      <div className="mb-4">
        <label className="form-label" htmlFor="login-password">
          Password
        </label>
        <input
          className={`form-control${validationErrors.password ? " is-invalid" : ""}`}
          id="login-password"
          type="password"
          autoComplete="current-password"
          value={password}
          aria-invalid={Boolean(validationErrors.password)}
          aria-describedby={validationErrors.password ? "login-password-error" : undefined}
          onChange={(event) => {
            setPassword(event.target.value);
            setValidationErrors((current) => ({ ...current, password: "" }));
            setFormError("");
          }}
        />
        {validationErrors.password && (
          <div className="invalid-feedback" id="login-password-error">
            {validationErrors.password}
          </div>
        )}
      </div>

      <button
        className="btn foodie-login-button w-100"
        type="submit"
        disabled={isBusy}
      >
        {loading ? "Restoring session..." : isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

export default LoginForm;
