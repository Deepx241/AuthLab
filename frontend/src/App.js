
import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
    return (
        <BrowserRouter>
            <Switch>

                <Route exact path="/" component={Landing} />

                <Route exact path="/login" component={Login} />

                <Route exact path="/register" component={Register} />

                {/* Redirect unknown URLs to Landing */}
                <Redirect to="/" />

            </Switch>
        </BrowserRouter>
    );
}

export default App;
                                 