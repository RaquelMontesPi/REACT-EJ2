// Importar la lista de todas las mascotas disponibles
import items from "../data/items";
// Importar el componente Card que muestra cada mascota
import Card from "./Card";

/**
 * Componente Grid: Contenedor que muestra todas las mascotas en un grid responsivo
 * Recorre la lista de mascotas y crea una Card por cada una
 */
export default function Grid() {
  return (
    <section className="grid">
      {/* map() transforma cada item en un componente Card 
          - Recorre el array items (8 mascotas)
          - Por cada mascota crea un componente Card
          - key: identificador único para optimización de React
          - item: pasa todos los datos de la mascota como prop al Card
      */}
      {items.map(item => (
        <Card key={item.id} item={item} />
      ))}
    </section>
  );
}
