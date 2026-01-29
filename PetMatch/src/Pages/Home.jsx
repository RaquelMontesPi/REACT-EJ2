import Grid from "../components/Grid";
import "./Home.css";

/**
 * Componente Home: Página principal de la aplicación
 * Muestra un encabezado de bienvenida y el grid con todas las mascotas disponibles
 */
export default function Home() {
  return (
    <div className="home-container">
      {/* Sección de encabezado con título y descripción */}
      <section className="home-header">
        <h1>🐾 Bienvenido a PetMatch</h1>
        <p>
          Encuentra a tu compañero perfecto. Todas nuestras mascotas están
          esperando un hogar lleno de amor.
        </p>
      </section>
      
      {/* Grid: Componente que muestra todas las tarjetas de mascotas */}
      <Grid />
    </div>
  );
}
