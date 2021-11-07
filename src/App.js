
import './App.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  
} from "react-router-dom";
import Accueil from './views/Accueil';
import Login from './components/Login';
import Account from './views/Account';
import Achat from './views/Achat';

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
          <Route path="/vente">
            <Achat />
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
