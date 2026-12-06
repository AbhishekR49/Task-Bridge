import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LoaderCircle } from "../../lib/icons";
import { useAuth } from "../../context/authContext";

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-page">
        <div className="text-center">
          <LoaderCircle size={30} className="mx-auto animate-spin text-brand" />
          <p className="mt-4 text-sm font-semibold text-muted">Restoring your session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
