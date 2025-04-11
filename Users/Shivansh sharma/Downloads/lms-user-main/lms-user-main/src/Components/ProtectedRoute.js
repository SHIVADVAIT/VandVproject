import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/authService';

const ProtectedRoute = ({ children }) => {
  const auth = isAuthenticated();
  
  if (!auth) {
    // Redirect to login if not authenticated
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute; 