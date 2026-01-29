import { useAdoption } from "../context/AdoptionContext";
import { useNavigate } from "react-router-dom";
import "./AdoptionModal.css";

/**
 * Componente AdoptionModal: Modal que aparece después de adoptar una mascota
 * Muestra un mensaje de confirmación y opciones de navegación
 */
export default function AdoptionModal() {
  // Obtener datos y funciones del contexto de adopciones
  const { showModal, closeModal, currentAnimal } = useAdoption();
  
  // Hook para navegar entre páginas
  const navigate = useNavigate();

  // Si el modal no debe mostrarse o no hay animal actual, no renderizar nada
  // Esto evita errores y optimiza el rendimiento
  if (!showModal || !currentAnimal) return null;

  /**
   * Función que cierra el modal y navega a "Mis Adopciones"
   */
  const handleViewAdoptions = () => {
    closeModal(); // Cerrar el modal
    navigate("/adopciones"); // Navegar a la página de adopciones
  };

  /**
   * Función que solo cierra el modal
   */
  const handleClose = () => {
    closeModal();
  };

  return (
    // Overlay oscuro de fondo - hacer click aquí cierra el modal
    <div className="modal-overlay" onClick={handleClose}>
      {/* Contenido del modal - evitar que clicks aquí cierren el modal */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Encabezado del modal */}
        <div className="modal-header">
          <h2>¡Adopción Exitosa! 🎉</h2>
          {/* Botón X para cerrar */}
          <button className="modal-close" onClick={handleClose}>
            ✕
          </button>
        </div>

        {/* Cuerpo del modal */}
        <div className="modal-body">
          {/* Información del animal adoptado */}
          <div className="modal-animal-info">
            <img src={currentAnimal.imagen} alt={currentAnimal.nombre} />
            <div>
              <h3>{currentAnimal.nombre}</h3>
              <p>{currentAnimal.descripcion}</p>
            </div>
          </div>

          {/* Mensaje de éxito */}
          <div className="modal-success-message">
            <span className="success-icon">✅</span>
            <p>
              ¡Felicidades! Has iniciado el proceso de adopción de{" "}
              <strong>{currentAnimal.nombre}</strong>. Nos pondremos en contacto
              contigo pronto para finalizar los detalles.
            </p>
          </div>
        </div>

        {/* Footer con botones de acción */}
        <div className="modal-footer">
          {/* Botón para cerrar y seguir explorando */}
          <button onClick={handleClose} className="modal-btn-secondary">
            Continuar Explorando
          </button>
          
          {/* Botón para ir a "Mis Adopciones" */}
          <button onClick={handleViewAdoptions} className="modal-btn-primary">
            Ver Mis Adopciones
          </button>
        </div>
      </div>
    </div>
  );
}
