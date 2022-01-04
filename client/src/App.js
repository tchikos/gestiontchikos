
import './App.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  
} from "react-router-dom";

import Accueil from './views/Vente/Accueil';
import Login from './components/Login';
import Account from './views/comptes/Account';
import Achat from './views/Achat/Achat';
import Stock from './views/Stock/Stock';

function App() {
  return (
    <div className="App">
    <Router>
      <Switch>  
          <Route path="/account">
            <Account />
          </Route>     
          <Route path="/login">
            <Login />
          </Route>   
          <Route path="/achat">
            <Achat />
          </Route>
          <Route path="/stock">
            <Stock />
          </Route>
          <Route path="/">
            <Accueil />
          </Route>
      </Switch>
    </Router>
    </div>
  );
}

export default App;
