import { Navigate, useOutletContext } from 'react-router';

function ProtectedRouter({ children }) {
  const { user } = useOutletContext();

  if (!user) {
    return <Navigate to={'/'} replace />;
  }

  return children;
}

export default ProtectedRouter;
