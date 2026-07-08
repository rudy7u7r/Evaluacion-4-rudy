// src/App.jsx
import { useState, useEffect } from 'react';
import { fetchPlatosChilenos } from './services/api';
import Navbar from './components/Navbar';
import MenuPizarra from './components/MenuPizarra';
import './App.css';

function App() {

  const [menu, setMenu] = useState(() => {
    try {
      const saved = localStorage.getItem('cocina_chilena_menu');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error cargando persistencia:", error);
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const cargarMenu = async () => {
    if (menu.length > 0) return;

    setLoading(true);
    setError(null);
    
    try {
      const datosHydratados = await fetchPlatosChilenos();
      setMenu(datosHydratados);
    } catch (err) {
      setError("Hubo un problema de red al obtener los platos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarMenu();
  }, []);


  useEffect(() => {
    localStorage.setItem('cocina_chilena_menu', JSON.stringify(menu));
  }, [menu]);

  const agregarPlato = (nombrePlato, precioIngresado) => {
    const precioValidado = Number(precioIngresado);
    
    if (Number.isNaN(precioValidado) || precioValidado < 0) {
      alert("Error: El precio debe ser un número positivo.");
      return; 
    }

    const nuevoPlato = {
      idMeal: Date.now().toString(),
      strMeal: nombrePlato,
      strMealThumb: '',
      precio: precioValidado,
      disponible: true
    };

    setMenu(prevMenu => [...prevMenu, nuevoPlato]);
  };

  const actualizarPrecio = (id, nuevoPrecio) => {
    const precioValidado = Number(nuevoPrecio);
    
    if (Number.isNaN(precioValidado) || precioValidado < 0) {
      alert("Error: El precio no es válido.");
      return;
    }

    setMenu(prevMenu => 
      prevMenu.map(plato => 
        plato.idMeal === id ? { ...plato, precio: precioValidado } : plato
      )
    );
  };

  const eliminarPlato = (id) => {
    setMenu(prevMenu => prevMenu.filter(plato => plato.idMeal !== id));
  };

  return (
    <>
      <Navbar />
      
      <main className="contenedor-principal">
        <section className="seccion-agregar">
          <h2>Agregar Nuevo Plato</h2>
          <form onSubmit={(e) => {
            e.preventDefault();
            agregarPlato(e.target.nombre.value, e.target.precio.value);
            e.target.reset();
          }}>
            <input type="text" name="nombre" placeholder="Nombre del plato" required />
            <input type="number" name="precio" placeholder="Precio" required />
            <button type="submit">Guardar</button>
          </form>
        </section>

        {loading && <div className="loading">Cargando el menú chileno...</div>}
        
        {error && (
          <div className="error-box">
            <p>{error}</p>
            <button onClick={cargarMenu}>Reintentar</button>
          </div>
        )}

        {!loading && !error && (
          <MenuPizarra 
            menu={menu} 
            onActualizarPrecio={actualizarPrecio} 
            onEliminarPlato={eliminarPlato} 
          />
        )}
      </main>
    </>
  );
}

export default App;