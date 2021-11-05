import logo from './logo.svg';
import './App.css';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link
} from "react-router-dom";
import Accueil from './views/Accueil';
import Login from './components/Login';

function App() {
  return (
    <div className="App">
    <Router>
      <Switch>      
          <Route path="/login">
            <Login />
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
