import React from 'react';
import CardPersonagem from './CardPersonagem';
import './ListaPersonagens.css';

function ListaPersonagens({ personagens, toggleFavorito }) {
  return (
    <div className="cards-container">
      {personagens.map((personagem) => (
        <CardPersonagem 
          key={personagem.id} 
          personagem={personagem} 
          toggleFavorito={toggleFavorito} 
        />
      ))}
    </div>
  );
}

export default ListaPersonagens;