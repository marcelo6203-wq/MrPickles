import React, { useEffect, useState } from 'react';
import ListaPersonagens from '../components/ListaPersonagens';
import BarraBusca from '../components/BarraBusca';

function Ricks() {
  const [personagens, setPersonagens] = useState([]);
  const [termoBusca, setTermoBusca] = useState('');
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?name=Morty`)
      .then(res => res.json())
      .then(data => setPersonagens(data.results || []));
  }, []);

  const personagensFiltrados = personagens.filter(p => 
    p.name.toLowerCase().includes(termoBusca.toLowerCase())
  );

  const toggleFavorito = (id) => {
    setFavoritos(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <h1>Personagens Rick</h1>
      <BarraBusca termoBusca={termoBusca} setTermoBusca={setTermoBusca} />
      <p>Favoritos: {favoritos.length}</p>
      <ListaPersonagens 
        personagens={personagensFiltrados} 
        toggleFavorito={toggleFavorito} 
      />
    </div>
  );
}

export default Ricks;