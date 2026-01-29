/**
 * items: Array con todas las mascotas disponibles para adopción
 * Este es el "mock data" o datos de prueba de la aplicación
 * En una app real, estos datos vendrían de una base de datos o API
 * 
 * Cada objeto representa una mascota con:
 * - id: Identificador único (número)
 * - nombre: Nombre de la mascota (string)
 * - precio: Tasa de adopción (string)
 * - imagen: Ruta a la imagen en la carpeta public (string)
 * - descripcion: Descripción breve de la mascota (string)
 */
const items = [
  {
    id: 1,
    nombre: "Luna",
    precio: "Tasa adopción: 50€",
    imagen: "/images/perro1.jpg", // Las imágenes están en public/images/
    descripcion: "Perrita cariñosa y muy sociable. Ideal para familias."
  },
  {
    id: 2,
    nombre: "Milo",
    precio: "Tasa adopción: 40€",
    imagen: "/images/gato1.jpg",
    descripcion: "Gato tranquilo, perfecto para pisos pequeños."
  },
  {
    id: 3,
    nombre: "Rocky",
    precio: "Tasa adopción: 60€",
    imagen: "/images/perro2.jpg",
    descripcion: "Energético y juguetón. Le encanta correr."
  },
  {
    id: 4,
    nombre: "Nala",
    precio: "Tasa adopción: 45€",
    imagen: "/images/gato2.jpg",
    descripcion: "Muy dulce, le encantan las caricias."
  },
  {
    id: 5,
    nombre: "Thor",
    precio: "Tasa adopción: 55€",
    imagen: "/images/perro3.jpg",
    descripcion: "Protectivo, ideal como compañero fiel."
  },
  {
    id: 6,
    nombre: "Mimi",
    precio: "Tasa adopción: 35€",
    imagen: "/images/gato3.jpg",
    descripcion: "Juguetona, perfecta para niños."
  },
  {
    id: 7,
    nombre: "Gatubela",
    precio: "Tasa adopción: 30€",
    imagen: "/images/gato4.jpg",
    descripcion: "Tranquila, perfecta para personas neurodivergentes."
  },
  {
    id: 8,
    nombre: "Hades",
    precio: "Tasa adopción: 40€",
    imagen: "/images/perro4.jpg",
    descripcion: "Cachorro tímido, ideal para vivir en apartamento."
  }
];

// Exportar el array para que pueda ser importado en otros archivos
// Se usa en: Grid.jsx, AnimalDetail.jsx
export default items;
