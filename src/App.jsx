import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { Home } from "./component/Home";
import { Game } from "./component/games/Game";
import WordChain from "./component/games/InterfaceImplemention/wordChain";
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/word-game" element={<Game />} />
        <Route path="/word-chain" element={<WordChain />} />
      </Routes>
    </Router>
  );
}

export default App;
