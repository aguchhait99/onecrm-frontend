import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useRedux';
import { useAuthVerification } from '../hooks/useAuthVerification';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isVerifying } = useAppSelector((state) => state.auth);

  // Verify session on every visit via GET /auth/me
  useAuthVerification();

  // While the /auth/me check is in-flight, show a full-screen loader
  // to prevent a flash-redirect to /login on hard refresh
  if (isVerifying) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          background: 'var(--bg-primary, #0f172a)',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            border: '4px solid rgba(255,255,255,0.12)',
            borderTop: '4px solid #6366f1',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }}
        />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
          Verifying session…
        </span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

