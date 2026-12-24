// Lays out the login form and returns signed-in users to their requested page.
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../components/auth/LoginForm";
import { useAuth } from "../context/AuthContext";

// Narrow a value from router state to an object before reading named properties from it.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Safely rebuild the originally requested URL, or fall back to the home page.
function getReturnPath(state: unknown): string {
  if (!isRecord(state) || !isRecord(state.from)) {
    return "/";
  }

  const { pathname, search, hash } = state.from;
  if (
    typeof pathname !== "string" ||
    !pathname.startsWith("/") ||
    pathname.startsWith("//")
  ) {
    return "/";
  }

  return `${pathname}${typeof search === "string" ? search : ""}${
    typeof hash === "string" ? hash : ""
  }`;
}

// Redirect signed-in visitors and otherwise lay out the login form with its return destination.
function Login() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const returnPath = getReturnPath(location.state);

  if (isAuthenticated) {
    // Avoid showing the login form again when an existing session opens this route.
    return <Navigate to={returnPath} replace />;
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-5">
        <div className="foodie-login-card card shadow-sm p-4 p-md-5">
          <h1 className="h2 mb-2">Welcome back</h1>
          <p className="foodie-login-description mb-4">
            Sign in to continue to FoodieHub.
          </p>
          {/* On success, return to the saved location instead of always navigating to home. */}
          <LoginForm
            onLoginSuccess={() => navigate(returnPath, { replace: true })}
          />
        </div>
      </div>
    </section>
  );
}

export default Login;
