import React from 'react';

function BarraBusca({ termoBusca, setTermoBusca }) {
  return (
    <input 
      type="text" 
      placeholder="Buscar personagem..." 
      value={termoBusca} 
      onChange={(e) => setTermoBusca(e.target.value)} 
      style={{
        padding: '0.5rem',
        fontSize: '1rem',
        width: '80%',
        margin: '1rem auto',
        display: 'block',
      }}
    />
  );
}

export default BarraBusca;