import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/features/auth/auth.store';
import { ROUTES } from '@/utils/constants';

export default function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Outlet />;
}

