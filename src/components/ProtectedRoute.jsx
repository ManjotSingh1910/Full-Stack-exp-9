import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Protects a route by requiring authentication.
 * Optionally restricts to a specific role.
 * @param {string} requiredRole - e.g. "ROLE_ADMIN" or "ROLE_USER"
 */
export default function ProtectedRoute({ requiredRole }) {
  const { user, loading } = useAuth();

  if (loading) return null; // prevent flash

  if (!user) return <Navigate to="/login" replace />;

  if (requiredRole && user.role !== requiredRole) {
    // Redirect to their actual dashboard
    const dest = user.role === 'ROLE_ADMIN' ? '/admin' : '/user';
    return <Navigate to={dest} replace />;
  }

  return <Outlet />;
}
