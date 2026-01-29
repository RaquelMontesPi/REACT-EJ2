// Importaciones de React Router para navegación entre páginas
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importación del Context que maneja el estado global de las adopciones
import { AdoptionProvider } from "./context/AdoptionContext";

// Importación de componentes reutilizables
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdoptionModal from "./components/AdoptionModal";

// Importación de todas las páginas de la aplicación
import Home from "./Pages/Home";
import MyAdoptions from "./Pages/MyAdoptions";
import Contact from "./Pages/Contact";
import AnimalDetail from "./Pages/AnimalDetail";
import NotFound from "./Pages/NotFound";
import "./App.css";

function App() {
  return (
    // BrowserRouter: Habilita la navegación en la aplicación usando el historial del navegador
    <BrowserRouter>
      {/* AdoptionProvider: Envuelve toda la app para que cualquier componente 
          pueda acceder al estado de adopciones (lista de animales adoptados, 
          funciones para adoptar, etc.) */}
      <AdoptionProvider>
        {/* Contenedor principal con flexbox para mantener el footer abajo */}
        <div className="app-container">
          {/* Header: Barra de navegación superior (sticky - siempre visible) */}
          <Header />
          
          {/* main: Contenedor del contenido principal de cada página */}
          <main className="main-content">
            {/* Modal que aparece cuando se adopta una mascota */}
            <AdoptionModal />
            
            {/* Routes: Define todas las rutas de la aplicación */}
            <Routes>
              {/* Ruta principal "/" - Muestra el grid de mascotas */}
              <Route path="/" element={<Home />} />
              
              {/* Ruta "/adopciones" - Muestra la lista de adopciones del usuario */}
              <Route path="/adopciones" element={<MyAdoptions />} />
              
              {/* Ruta "/contacto" - Formulario de contacto */}
              <Route path="/contacto" element={<Contact />} />
              
              {/* Ruta "/animal/:id" - Detalle de una mascota específica 
                  :id es un parámetro dinámico (ej: /animal/1, /animal/2) */}
              <Route path="/animal/:id" element={<AnimalDetail />} />
              
              {/* Ruta "*" - Página 404 para rutas no encontradas */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          
          {/* Footer: Pie de página, se mantiene siempre abajo gracias al flexbox */}
          <Footer />
        </div>
      </AdoptionProvider>
    </BrowserRouter>
  );
}

export default App;
