// src/services/api.js

const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile';

export const fetchPlatosChilenos = async () => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();


    if (data.meals) {

      const platosHidratados = data.meals.map(plato => ({
        ...plato,        
        precio: 0,       
        disponible: true 
      }));
      
      return platosHidratados; 
    }
    
    return []; 
    
  } catch (error) {
    console.error("Error al consumir la API en api.js:", error);
    throw error; 
  }
};