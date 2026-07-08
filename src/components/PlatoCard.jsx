import { useState } from 'react';

function PlatoCard({ plato, onActualizarPrecio, onEliminarPlato }) {
  const [nuevoPrecioInput, setNuevoPrecioInput] = useState('');

  const handleEditSubmit = (e) => {
    e.preventDefault();
    onActualizarPrecio(plato.idMeal, nuevoPrecioInput);
    setNuevoPrecioInput(''); 
  };

  return (
    <div className="plato-card">
      {plato.strMealThumb && (
        <img 
          src={plato.strMealThumb} 
          alt={plato.strMeal} 
          className="plato-imagen" 
        />
      )}
      <div className="plato-info">
        <h3>{plato.strMeal}</h3>
        <p className="plato-precio">
          Precio: {plato.precio === 0 ? '$0 (Por definir)' : `$${plato.precio}`}
        </p>
        <p className={`plato-estado ${plato.disponible ? 'disponible' : 'sin-stock'}`}>
          {plato.disponible ? '✓ Disponible' : '✗ Sin Stock'}
        </p>
        
        <form onSubmit={handleEditSubmit} className="form-precio">
          <input
            type="number"
            placeholder="Nuevo precio"
            value={nuevoPrecioInput}
            onChange={(e) => setNuevoPrecioInput(e.target.value)}
            min="0"
            required
          />
          <button type="submit" className="btn-cambiar">Actualizar</button>
        </form>

 
        <button 
          onClick={() => onEliminarPlato(plato.idMeal)} 
          className="btn-eliminar"
        >
          Eliminar Plato
        </button>
      </div>
    </div>
  );
}

export default PlatoCard;