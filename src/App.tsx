import React from "react";
import logo from "./logo.svg";
import "./App.css";
import { Games } from "./components/games/index";

import data from "./data.json";
import { Home } from "./pages/home";

function App() {
  return (
    <div>
      <Home />
    </div>
  );
}

export default App;
