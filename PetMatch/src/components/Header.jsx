import { Link, NavLink } from "react-router-dom";
import { useAdoption } from "../context/AdoptionContext";

/**
 * Componente Header: Barra de navegación superior
 * Es sticky (se mantiene visible al hacer scroll)
 * Usa NavLink para mostrar el link activo con estilo diferente
 */
export default function Header() {
  // Obtener la lista de adopciones del contexto global
  const { adoptions } = useAdoption();

  return (
    <header>
      {/* Logo clickeable que lleva al home - usa Link simple para navegación SPA */}
      <Link to="/" className="logo-link">
        <h1>🐾 PetMatch</h1>
      </Link>
      
      {/* Menú de navegación con NavLink para mostrar el elemento activo */}
      <nav>
        <ul>
          {/* NavLink al home - se marca como activo cuando estamos en "/" */}
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Inicio
            </NavLink>
          </li>
          
          {/* NavLink a "Mis Adopciones" con badge que muestra la cantidad */}
          <li>
            <NavLink 
              to="/adopciones"
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Mis Adopciones
              {/* Mostrar badge solo si hay adopciones (adoptions.length > 0) */}
              {adoptions.length > 0 && (
                <span className="adoption-badge">{adoptions.length}</span>
              )}
            </NavLink>
          </li>
          
          {/* NavLink a la página de contacto */}
          <li>
            <NavLink 
              to="/contacto"
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Contacto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
