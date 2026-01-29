import { createContext, useContext, useState } from "react";

// Crear el contexto: esto permite compartir datos entre componentes sin pasar props manualmente
const AdoptionContext = createContext();

/**
 * AdoptionProvider: Componente que envuelve la aplicación y proporciona
 * el estado global de adopciones a todos los componentes hijos
 */
export function AdoptionProvider({ children }) {
  // Estado que almacena la lista de adopciones del usuario (array de objetos)
  const [adoptions, setAdoptions] = useState([]);
  
  // Estado que controla si el modal de confirmación está visible o no
  const [showModal, setShowModal] = useState(false);
  
  // Estado que guarda el animal que se acaba de adoptar (para mostrarlo en el modal)
  const [currentAnimal, setCurrentAnimal] = useState(null);

  /**
   * Función para agregar una nueva adopción
   * @param {Object} animal - Objeto con los datos del animal (id, nombre, imagen, etc.)
   * @returns {boolean} - true si se agregó, false si ya estaba adoptado
   */
  const addAdoption = (animal) => {
    // Verificar si el animal ya fue adoptado anteriormente
    // some() devuelve true si encuentra al menos un elemento que cumple la condición
    const alreadyAdopted = adoptions.some((a) => a.id === animal.id);
    
    if (!alreadyAdopted) {
      // Crear un nuevo objeto de adopción con datos adicionales
      const adoption = {
        ...animal, // Copia todas las propiedades del animal (id, nombre, imagen, etc.)
        adoptionDate: new Date().toISOString(), // Fecha y hora actual en formato ISO
        adoptionId: Date.now(), // ID único para esta adopción (timestamp en milisegundos)
      };
      
      // Actualizar el array de adopciones agregando la nueva adopción
      setAdoptions([...adoptions, adoption]); // ... crea una copia del array y agrega el nuevo elemento
      
      // Guardar el animal actual para mostrarlo en el modal
      setCurrentAnimal(animal);
      
      // Mostrar el modal de confirmación
      setShowModal(true);
      
      return true; // Adopción exitosa
    }
    return false; // El animal ya estaba adoptado
  };

  /**
   * Función para eliminar una adopción de la lista
   * @param {number} adoptionId - ID único de la adopción a eliminar
   */
  const removeAdoption = (adoptionId) => {
    // filter() crea un nuevo array excluyendo el elemento que coincide con el ID
    setAdoptions(adoptions.filter((a) => a.adoptionId !== adoptionId));
  };

  /**
   * Función para cerrar el modal de confirmación
   */
  const closeModal = () => {
    setShowModal(false);
    setCurrentAnimal(null); // Limpiar el animal actual
  };

  // Provider: hace que estos valores y funciones estén disponibles para todos los componentes hijos
  return (
    <AdoptionContext.Provider
      value={{
        adoptions,        // Lista de adopciones
        addAdoption,      // Función para adoptar
        removeAdoption,   // Función para cancelar adopción
        showModal,        // Estado del modal
        closeModal,       // Función para cerrar modal
        currentAnimal,    // Animal actual del modal
      }}
    >
      {children} {/* Renderiza todos los componentes hijos */}
    </AdoptionContext.Provider>
  );
}

/**
 * Hook personalizado para usar el contexto de adopciones
 * Simplifica el acceso al contexto en cualquier componente
 */
export function useAdoption() {
  const context = useContext(AdoptionContext);
  
  // Verificar que el hook se use dentro del Provider
  if (!context) {
    throw new Error("useAdoption must be used within AdoptionProvider");
  }
  
  return context; // Devuelve todos los valores y funciones del contexto
}
