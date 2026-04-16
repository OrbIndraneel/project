import { Navigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

export function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAppContext();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'ngo' ? '/ngo' : '/volunteer'} replace />;
  }

  return children;
}
