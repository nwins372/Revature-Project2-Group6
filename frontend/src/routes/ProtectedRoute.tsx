// Holds protected pages until session restoration finishes and remembers the requested location.
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Hold child routes until auth restoration finishes; send signed-out users to Login with their URL.
function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // Wait for storage restoration; redirecting early could misclassify a returning user as signed out.
    return (
      <div className="py-5 text-center" role="status">
        Restoring your session...
      </div>
    );
  }

  if (!isAuthenticated) {
    // Save the complete location so Login can return here after authentication succeeds.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
