// src/components/PrivateRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
  const isAuthenticated = !!localStorage.getItem('access_token');
  // const isPaid = localStorage.getItem('is_paid') === 'true'; // Convert string to boolean

  if (!isAuthenticated) {
    return <Navigate to="/LoginPage" replace />;
  }

  // if (!isPaid) {
  //   return <Navigate to="/choose-plan" replace />;
  // }

  return <Outlet />;
};

export default PrivateRoute;