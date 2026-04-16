import { Navigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';

export function PublicRoute({ children }) {
  const { user } = useAppContext();

  if (user) {
    // Redirect to their respective dashboard if they are already logged in
    return <Navigate to={user.role === 'ngo' ? '/ngo' : '/volunteer'} replace />;
  }

  return children;
}
