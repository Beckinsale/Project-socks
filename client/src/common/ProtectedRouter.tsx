import { UserType } from '@/types/auth';
import { Navigate, useOutletContext } from 'react-router';
import React from 'react';

function ProtectedRouter({ children }: { children: React.ReactNode }) {
  const { user } = useOutletContext<{ user: UserType | null }>();

  if (!user) {
    return <Navigate to={'/'} replace />;
  }

  return children;
}

export default ProtectedRouter;
