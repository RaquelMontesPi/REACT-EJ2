import { useAdoption } from "../context/AdoptionContext";
import { Link } from "react-router-dom";
import "./MyAdoptions.css";

/**
 * Componente MyAdoptions: Página que muestra todas las adopciones del usuario
 * Lista todas las mascotas que el usuario ha solicitado adoptar
 */
export default function MyAdoptions() {
  // Obtener lista de adopciones y función para eliminar del contexto
  const { adoptions, removeAdoption } = useAdoption();

  /**
   * Función auxiliar para formatear la fecha de adopción
   * Convierte una fecha ISO a formato legible en español
   * @param {string} dateString - Fecha en formato ISO (ej: "2026-01-27T10:30:00.000Z")
   * @returns {string} - Fecha formateada (ej: "27 de enero de 2026, 10:30")
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="my-adoptions-container">
      {/* Encabezado de la página */}
      <section className="my-adoptions-header">
        <h1>Mis Adopciones 💚</h1>
        <p>
          Aquí puedes ver todas las mascotas que has solicitado adoptar. Nos
          pondremos en contacto contigo pronto.
        </p>
      </section>

      <div className="adoptions-content">
        {/* Renderizado condicional: si no hay adopciones, mostrar estado vacío */}
        {adoptions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🐾</span>
            <h2>Aún no has solicitado ninguna adopción</h2>
            <p>Explora nuestro catálogo y encuentra a tu compañero perfecto</p>
            {/* Link para ir al home y explorar mascotas */}
            <Link to="/" className="explore-btn">
              Explorar Mascotas
            </Link>
          </div>
        ) : (
          /* Si hay adopciones, mostrar la lista */
          <div className="adoptions-list">
            {/* map() recorre cada adopción y crea un elemento visual por cada una */}
            {adoptions.map((adoption) => (
              // key: identificador único necesario para React (optimización)
              <div key={adoption.adoptionId} className="adoption-item">
                
                {/* Imagen de la mascota adoptada */}
                <div className="adoption-image">
                  <img src={adoption.imagen} alt={adoption.nombre} />
                </div>

                {/* Información de la adopción */}
                <div className="adoption-info">
                  <h3>{adoption.nombre}</h3>
                  <p className="adoption-description">
                    {adoption.descripcion}
                  </p>
                  <p className="adoption-price">{adoption.precio}</p>
                  
                  {/* Fecha formateada de cuándo se solicitó la adopción */}
                  <p className="adoption-date">
                    <strong>Fecha de solicitud:</strong>{" "}
                    {formatDate(adoption.adoptionDate)}
                  </p>
                  
                  {/* Badge de estado "En proceso" */}
                  <div className="adoption-status">
                    <span className="status-badge">⏳ En proceso</span>
                  </div>
                </div>

                {/* Botones de acción */}
                <div className="adoption-actions">
                  {/* Link para ver el detalle completo del animal */}
                  <Link
                    to={`/animal/${adoption.id}`}
                    className="view-detail-btn"
                  >
                    Ver Detalle
                  </Link>
                  
                  {/* Botón para cancelar/eliminar la adopción */}
                  <button
                    onClick={() => removeAdoption(adoption.adoptionId)}
                    className="cancel-btn"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
