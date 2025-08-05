import React, { useState } from 'react';
import './CardPersonagem.css';

function CardPersonagem({ personagem, toggleFavorito }) {
  const [expandido, setExpandido] = useState(false);

  const statusClasse = personagem.status.toLowerCase(); // alive, dead, unknown

  return (
    <div className={`card ${statusClasse}`}>
      <img src={personagem.image} alt={personagem.name} />
      <h2>{personagem.name}</h2>
      <p><strong>Dimensão:</strong> {personagem.origin.name}</p>

      <button onClick={() => setExpandido(!expandido)}>
        {expandido ? 'Ver menos' : 'Ver mais'}
      </button>

      {expandido && (
        <div className="detalhes">
          <p><strong>Espécie:</strong> {personagem.species}</p>
          <p><strong>Status:</strong> {personagem.status}</p>
        </div>
      )}

      <button onClick={() => toggleFavorito(personagem.id)}>
        Favoritar 
      </button>
    </div>
  );
}

export default CardPersonagem;

