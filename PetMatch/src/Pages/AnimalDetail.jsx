import { useParams, useNavigate } from "react-router-dom";
import { useAdoption } from "../context/AdoptionContext";
import items from "../data/items";
import Breadcrumbs from "../components/Breadcrumbs";
import RelatedAnimals from "../components/RelatedAnimals";
import "./AnimalDetail.css";

/**
 * Componente AnimalDetail: Página de detalles de una mascota específica
 * Muestra información completa, breadcrumbs de navegación y sugerencias de mascotas relacionadas
 */
export default function AnimalDetail() {
  // useParams: obtiene parámetros de la URL (en este caso :id)
  // Si la URL es /animal/3, entonces id = "3"
  const { id } = useParams();
  
  // Hook para navegar entre páginas
  const navigate = useNavigate();
  
  // Obtener la función addAdoption del contexto
  const { addAdoption } = useAdoption();
  
  // Buscar el animal en la lista de items usando el ID de la URL
  // parseInt convierte el string "3" a número 3
  // find() busca el primer elemento que cumple la condición
  const animal = items.find((item) => item.id === parseInt(id));

  /**
   * Función que adopta el animal actual
   * Abre el modal de confirmación automáticamente
   */
  const handleAdopt = () => {
    addAdoption(animal);
  };

  // Si no se encuentra el animal (ID inválido), mostrar mensaje de error
  if (!animal) {
    return (
      <div className="detail-container">
        <Breadcrumbs />
        <div className="animal-not-found">
          <h2>🐾 Animal no encontrado</h2>
          <p>Lo sentimos, no pudimos encontrar la mascota que buscas.</p>
          <button onClick={() => navigate("/")} className="back-btn">
            ← Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  // Si se encuentra el animal, mostrar su información completa
  return (
    <div className="detail-container">
      {/* Breadcrumbs: muestra la ruta de navegación (Home > Detalles) */}
      <Breadcrumbs />
      
      {/* Botón para volver al inicio */}
      <button onClick={() => navigate("/")} className="back-btn">
        ← Volver al Inicio
      </button>

      {/* Contenedor principal con layout de 2 columnas (imagen y detalles) */}
      <div className="detail-content">
        {/* Columna izquierda: Imagen grande del animal */}
        <div className="detail-image">
          <img src={animal.imagen} alt={animal.nombre} />
        </div>

        {/* Columna derecha: Información detallada */}
        <div className="detail-info">
          {/* Nombre del animal */}
          <h1>{animal.nombre}</h1>
          
          {/* Precio/Tasa de adopción */}
          <p className="detail-price">{animal.precio}</p>
          
          {/* Descripción completa (no se recorta como en las tarjetas) */}
          <p className="detail-description">{animal.descripcion}</p>

          {/* Lista de características extras no mostradas en la tarjeta */}
          <div className="detail-features">
            <h3>Incluye:</h3>
            <ul>
              <li>✅ Vacunado y desparasitado</li>
              <li>✅ Microchip identificativo</li>
              <li>✅ Esterilizado</li>
              <li>✅ Revisión veterinaria completa</li>
              <li>✅ Certificado de adopción</li>
              <li>✅ Primera consulta veterinaria gratuita</li>
            </ul>
          </div>

          {/* Botones de acción */}
          <div className="detail-actions">
            {/* Botón principal: Adoptar (abre el modal) */}
            <button onClick={handleAdopt} className="adopt-main-btn">
              💚 Solicitar Adopción
            </button>
            
            {/* Botón secundario: Ir a contacto */}
            <button
              onClick={() => navigate("/contacto")}
              className="contact-btn"
            >
              📧 Más Información
            </button>
          </div>
        </div>
      </div>

      {/* Sección de mascotas relacionadas: muestra 3 sugerencias aleatorias */}
      <RelatedAnimals currentAnimalId={animal.id} />
    </div>
  );
}
