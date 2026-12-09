import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../store/authSlice';

export default function ProtectedRoute({ basePath, children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const location = useLocation();
  const prefix = basePath || '';

  if (!isAuthenticated) {
    return (
      <Navigate
        to={`${prefix}/login`}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}
