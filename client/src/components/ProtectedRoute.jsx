import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="page-shell container" style={{ display: 'grid', placeItems: 'center' }}>
        <div className="surface-card" style={{ padding: '28px 36px', textAlign: 'center' }}>
          <div className="font-display" style={{ fontSize: '1.2rem' }}>Preparing your Nutrify space…</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
