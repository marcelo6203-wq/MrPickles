import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Ricks from './pages/Ricks';
import Mortys from './pages/Mortys';
import './App.css';

//const imagemMrPickles = 'https://static.wikia.nocookie.net/mrpickles/images/6/66/MrPicklesWiki.png';
//const imagemMrPickles = 'https://placekitten.com/600/200'; // imagem genérica
const imagemMrPickles = process.env.PUBLIC_URL + "/Mr1.png";

function App() {
  return (
    <Router>
      <div className="app-container">
        <img 
          src={imagemMrPickles} 
          alt="Mr. Pickles" 
          className="mr-pickles-banner" 
        />
        <h1>Rick & Morty Explorer</h1>
        <nav>
          <Link to="/ricks">Ricks</Link>
          <Link to="/mortys">Mortys</Link>
        </nav>
        <Routes>
          <Route path="/ricks" element={<Ricks />} />
          <Route path="/mortys" element={<Mortys />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;