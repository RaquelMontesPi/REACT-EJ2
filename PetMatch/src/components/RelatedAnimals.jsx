import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import items from "../data/items";
import "./RelatedAnimals.css";

/**
 * Componente RelatedAnimals: Muestra sugerencias de mascotas relacionadas
 * Aparece en la página de detalles con 3 animales aleatorios diferentes al actual
 * @param {number} currentAnimalId - ID del animal actual (para excluirlo de las sugerencias)
 */
export default function RelatedAnimals({ currentAnimalId }) {
  const navigate = useNavigate();

  /**
   * useMemo: Memoriza el cálculo de animales relacionados para optimizar rendimiento
   * Solo se recalcula si cambia currentAnimalId
   * 
   * Proceso:
   * 1. Filtra el animal actual de la lista
   * 2. Mezcla aleatoriamente los animales restantes
   * 3. Toma los primeros 3
   */
  const relatedAnimals = useMemo(() => {
    // Filtrar: excluir el animal actual
    const otherAnimals = items.filter(item => item.id !== currentAnimalId);
    
    // Algoritmo de Fisher-Yates para mezclar aleatoriamente el array
    const shuffled = [...otherAnimals];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    // Tomar solo los primeros 3 elementos
    return shuffled.slice(0, 3);
  }, [currentAnimalId]);

  /**
   * Función que navega al detalle de otro animal
   * @param {number} id - ID del animal seleccionado
   */
  const handleAnimalClick = (id) => {
    // Navegar a la nueva ruta de detalle
    navigate(`/animal/${id}`);
    
    // Hacer scroll al inicio de la página para mejor experiencia de usuario
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="related-animals">
      <h2>También te podría gustar...</h2>
      
      <div className="related-grid">
        {relatedAnimals.map(animal => (
          <div 
            key={animal.id} 
            className="related-card"
            onClick={() => handleAnimalClick(animal.id)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              // Permitir activación con Enter o Espacio (accesibilidad)
              if (e.key === 'Enter' || e.key === ' ') {
                handleAnimalClick(animal.id);
              }
            }}
          >
            {/* Imagen de la mascota */}
            <div className="related-image">
              <img src={animal.imagen} alt={animal.nombre} />
            </div>
            
            {/* Información básica */}
            <div className="related-info">
              <h3>{animal.nombre}</h3>
              <p className="related-description">{animal.descripcion}</p>
              <strong className="related-price">{animal.precio}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
