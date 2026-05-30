import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function withAuth(Component, allowedRoles = []) {
  return function ProtectedComponent(props) {
    const { user, loading } = useAuth();

    if (loading) {
      return <div className="p-6 text-sm text-slate-500">Checking access...</div>;
    }

    if (!user) {
      return <Navigate to="/login" replace />;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }

    return <Component {...props} />;
  };
}

export default withAuth;
