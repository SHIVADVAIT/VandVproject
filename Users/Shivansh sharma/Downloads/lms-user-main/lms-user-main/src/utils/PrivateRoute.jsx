import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { isAuthenticated, removeToken } from './authService';

const PrivateRoute = ({ component: Component, ...rest }) => {
  const renderComponent = (props) => {
    if (!isAuthenticated()) {
      removeToken(); // Ensure token is removed if not authenticated
      return <Redirect to="/login" />;
    }
    return <Component {...props} />;
  };

  return <Route {...rest} render={renderComponent} />;
};

export default PrivateRoute;
