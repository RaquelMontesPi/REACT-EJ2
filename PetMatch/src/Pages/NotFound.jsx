import { Link } from "react-router-dom";
import "./NotFound.css";

/**
 * Componente NotFound: Página de error 404
 * Se muestra cuando el usuario intenta acceder a una URL que no existe
 * Ruta: path="*" en App.jsx (captura todas las rutas no definidas)
 */
export default function NotFound() {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        {/* Número 404 grande */}
        <h1 className="notfound-title">404</h1>
        
        {/* Emoji decorativo */}
        <p className="notfound-emoji">🐕‍🦺</p>
        
        {/* Mensaje de error */}
        <h2>¡Página no encontrada!</h2>
        <p className="notfound-message">
          Parece que esta página se fue a pasear y no volvió...
        </p>
        
        {/* Link para volver al home */}
        <Link to="/" className="notfound-btn">
          🏠 Volver al Inicio
        </Link>
      </div>
    </div>
  );
}
