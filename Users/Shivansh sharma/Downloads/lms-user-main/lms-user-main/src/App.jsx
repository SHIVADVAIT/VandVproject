import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Login from './pages/login/Login';
import Home from './pages/home/Home';
import Training from './pages/Training';
import PrivateRoute from './utils/PrivateRoute';
import UserList from './Components/card/ActualTable';

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/login" component={Login} />
        <PrivateRoute path="/home" component={Home} />
        <Route path="/mui" component={UserList}/>
        <PrivateRoute path="/training" component={Training} />
        {/* Add other private routes here */}
        <Redirect from="*" to="/home" />
      </Switch>
    </Router>
  );
}

export default App;
