import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Navigation from "./components/Navigation";
import { BrowserRouter, Routes, Route } from "react-router";
import Ingredient from "./pages/Ingredient";
import User from "./pages/User";
import Recipe from "./pages/Recipe";
import Step from "./pages/Step";
import Favorite from "./pages/Favorite";
import Home from "./pages/Home";

function App() {
  return (
    <div className="App-content">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" elements={<Recipe />} />
          <Route path="/ingredient" elements={<Ingredient />} />
          <Route path="/user" elements={<User />} />
          <Route path="/step" elements={<Step />} />
          <Route path="/home" elements={<Home />} />
          <Route path="/favorite" elements={<Favorite />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
