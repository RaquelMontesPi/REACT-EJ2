import { Link, useLocation } from "react-router-dom";
import "./Breadcrumbs.css";

/**
 * Componente Breadcrumbs (Migas de pan): Muestra la ruta de navegación actual
 * Ayuda al usuario a saber dónde está y le permite navegar fácilmente a páginas anteriores
 * Ejemplo: Home > Detalles > Mis Adopciones
 */
export default function Breadcrumbs() {
  // useLocation: obtiene la ubicación actual (pathname, search, hash, etc.)
  const location = useLocation();
  
  /**
   * Mapeo de rutas a nombres legibles en español
   * Transforma "/adopciones" → "Mis Adopciones"
   */
  const pathNames = {
    "/": "Inicio",
    "/adopciones": "Mis Adopciones",
    "/contacto": "Contacto",
    "/animal": "Detalles"
  };

  /**
   * Función que divide el pathname en segmentos
   * Ejemplo: "/animal/3" → ["animal", "3"]
   */
  const pathSegments = location.pathname.split("/").filter(Boolean);

  // Si estamos en la página principal, no mostrar breadcrumbs
  if (location.pathname === "/") {
    return null;
  }

  /**
   * Construye el array de breadcrumbs a mostrar
   * Cada breadcrumb tiene un nombre y una ruta
   */
  const breadcrumbs = [
    { name: "Inicio", path: "/" } // Siempre incluye el inicio
  ];

  // Construir la ruta acumulativa para cada segmento
  let currentPath = "";
  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    
    // Si es un número (ID de animal), usar el nombre "Detalles"
    if (!isNaN(segment)) {
      breadcrumbs.push({
        name: "Detalles",
        path: currentPath
      });
    } else {
      // Usar el nombre del mapeo o capitalizar el segmento
      breadcrumbs.push({
        name: pathNames[currentPath] || segment.charAt(0).toUpperCase() + segment.slice(1),
        path: currentPath
      });
    }
  });

  return (
    <nav className="breadcrumbs" aria-label="Navegación de ruta">
      <ol className="breadcrumbs-list">
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.path} className="breadcrumb-item">
            {/* Si es el último elemento, no es clickeable */}
            {index === breadcrumbs.length - 1 ? (
              <span className="breadcrumb-current">{crumb.name}</span>
            ) : (
              <>
                {/* Link clickeable para navegación */}
                <Link to={crumb.path} className="breadcrumb-link">
                  {crumb.name}
                </Link>
                {/* Separador visual entre breadcrumbs */}
                <span className="breadcrumb-separator"> &gt; </span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
