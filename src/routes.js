
{/**

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Accueil from './views/Accueil';
const Account = React.lazy(() => import('./views/Account'));

export default function app(){
  return(
    <React.Suspense fallback={<p>Loading...</p>}>
  <Router>
    <Switch>
      
      <Route path="/account">
        <Account />
      </Route>
      <Route exact path="/">
        <Accueil />
      </Route>
    </Switch>
  </Router>
</React.Suspense>
  )
}
*/}

{/** import React from 'react';


const Account = React.lazy(() => import('./views/Account'));





const routes = [

  { path: '/account', exact: true, name: 'Account', component: Account },
  
];

export default routes;
*/}