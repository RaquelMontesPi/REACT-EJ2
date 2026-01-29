import { useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Componente Card: Tarjeta que muestra la información de una mascota
 * @param {Object} item - Objeto con datos del animal (id, nombre, imagen, descripcion, precio)
 */
export default function Card({ item }) {
  // Estado local para controlar si el usuario le dio "like" a esta mascota
  // false = corazón blanco, true = corazón rojo
  const [liked, setLiked] = useState(false);
  
  // Hook de React Router para navegar programáticamente entre páginas
  const navigate = useNavigate();

  /**
   * Función que navega a la página de detalles del animal
   * Se ejecuta al hacer click en el botón "Adoptar"
   */
  const handleViewDetails = () => {
    // Navega a la ruta /animal/[id] (ej: /animal/1, /animal/2)
    navigate(`/animal/${item.id}`);
  };

  return (
    <div className="card">
      {/* Botón de "Me gusta" en la esquina superior derecha */}
      <button
        // Clases dinámicas: agrega "liked" cuando el estado liked es true
        className={`like-heart ${liked ? "liked" : ""}`}
        // Al hacer click, cambia el estado de liked (true ↔ false)
        onClick={() => setLiked(!liked)}
        // Etiqueta de accesibilidad para lectores de pantalla
        aria-label="Me gusta"
      >
        {/* Muestra corazón rojo si liked=true, corazón blanco si liked=false */}
        {liked ? "❤️" : "🤍"}
      </button>
      
      {/* Imagen de la mascota */}
      <img src={item.imagen} alt={item.nombre} />
      
      {/* Nombre de la mascota */}
      <h3>{item.nombre}</h3>
      
      {/* Descripción breve */}
      <p>{item.descripcion}</p>
      
      {/* Precio/Tasa de adopción */}
      <strong>{item.precio}</strong>

      {/* Botón que lleva a la página de detalles */}
      <button onClick={handleViewDetails} className="adopt-btn">
        🏠 Adoptar
      </button>
    </div>
  );
}
