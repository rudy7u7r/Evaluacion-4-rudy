import PlatoCard from './PlatoCard';

function MenuPizarra({ menu, onActualizarPrecio, onEliminarPlato }) {
  return (
    <div className="menu-pizarra">
      {menu.length === 0 ? (
        <p className="no-platos">No hay platos disponibles en el menú actual.</p>
      ) : (
        menu.map((plato) => (
          <PlatoCard
            key={plato.idMeal} 
            plato={plato}
            onActualizarPrecio={onActualizarPrecio}
            onEliminarPlato={onEliminarPlato}
          />
        ))
      )}
    </div>
  );
}

export default MenuPizarra;