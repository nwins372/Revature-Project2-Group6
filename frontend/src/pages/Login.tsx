import { Navigate, useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../components/auth/LoginForm";
import { useAuth } from "../context/AuthContext";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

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

function Login() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const returnPath = getReturnPath(location.state);

  if (isAuthenticated) {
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
          <LoginForm
            onLoginSuccess={() => navigate(returnPath, { replace: true })}
          />
        </div>
      </div>
    </section>
  );
}

export default Login;
