
import React from "react";
import {
    BrowserRouter,
    Switch,
    Route,
    Redirect
} from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
    return (
        <BrowserRouter>
            <Switch>

                <Route exact path="/" component={Landing} />

                <Route exact path="/login" component={Login} />

                <Route exact path="/register" component={Register} />

                <Route exact path="/dashboard" component={Dashboard} />

                <Redirect to="/" />

            </Switch>
        </BrowserRouter>
    );
}

export default App;
