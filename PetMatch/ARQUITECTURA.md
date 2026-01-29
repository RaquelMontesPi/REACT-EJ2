# 📚 Arquitectura de PetMatch

## 🎯 Descripción General
PetMatch es una aplicación web de adopción de mascotas construida con React y Vite. Permite a los usuarios explorar mascotas disponibles, ver detalles individuales, y gestionar sus solicitudes de adopción.

---

## 🏗️ Estructura del Proyecto

```
PetMatch/
├── public/                    # Archivos públicos (imágenes)
│   └── images/               # Fotos de las mascotas
├── src/
│   ├── components/           # Componentes reutilizables
│   │   ├── Card.jsx         # Tarjeta de mascota
│   │   ├── Grid.jsx         # Grid de tarjetas
│   │   ├── Header.jsx       # Barra de navegación
│   │   ├── Footer.jsx       # Pie de página
│   │   └── AdoptionModal.jsx # Modal de confirmación
│   ├── Pages/                # Páginas de la aplicación
│   │   ├── Home.jsx         # Página principal (grid)
│   │   ├── MyAdoptions.jsx  # Lista de adopciones del usuario
│   │   ├── AnimalDetail.jsx # Detalle de una mascota
│   │   ├── Contact.jsx      # Formulario de contacto
│   │   └── NotFound.jsx     # Página 404
│   ├── context/              # Context API (estado global)
│   │   └── AdoptionContext.jsx
│   ├── data/                 # Datos mock
│   │   └── items.js         # Lista de mascotas
│   ├── App.jsx              # Componente raíz con rutas
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales
└── package.json             # Dependencias del proyecto
```

---

## 🔄 Flujo de la Aplicación

### 1. **Inicio de la App** (`main.jsx` → `App.jsx`)
   - `main.jsx` renderiza el componente `App`
   - `App.jsx` configura las rutas y envuelve todo en `AdoptionProvider`

### 2. **Navegación** (React Router)
   - `/` → Home (muestra todas las mascotas)
   - `/adopciones` → MyAdoptions (lista de adopciones)
   - `/contacto` → Contact (formulario)
   - `/animal/:id` → AnimalDetail (detalle de mascota)
   - Cualquier otra ruta → NotFound (404)

### 3. **Flujo de Adopción**
   ```
   Usuario ve mascota en Home
      ↓
   Click en "Adoptar" (Card.jsx)
      ↓
   Navega a AnimalDetail (/animal/:id)
      ↓
   Click en "Solicitar Adopción"
      ↓
   Se ejecuta addAdoption() (Context)
      ↓
   Se muestra AdoptionModal
      ↓
   Usuario puede ver "Mis Adopciones"
   ```

---

## 🧩 Componentes Principales

### **Card.jsx**
- **Propósito**: Mostrar una mascota en formato tarjeta
- **Props**: `item` (objeto con datos de la mascota)
- **Estado local**: `liked` (boolean para el corazón)
- **Funcionalidad**: 
  - Botón de like (corazón flotante)
  - Botón "Adoptar" que navega a detalles

### **Grid.jsx**
- **Propósito**: Contenedor del grid de mascotas
- **Datos**: Importa `items` y crea un `<Card>` por cada uno
- **Layout**: Grid responsivo (4 columnas → 2 en móvil)

### **Header.jsx**
- **Propósito**: Barra de navegación superior
- **Características**:
  - Sticky (siempre visible)
  - Logo clickeable (recarga en home)
  - Badge con número de adopciones
  - Links de navegación

### **AdoptionModal.jsx**
- **Propósito**: Confirmación visual de adopción exitosa
- **Estado**: Controlado por `AdoptionContext`
- **Funcionalidad**: 
  - Muestra animal adoptado
  - Permite navegar a "Mis Adopciones"
  - Se cierra al hacer click fuera

---

## 🗂️ Gestión de Estado

### **Context API** (`AdoptionContext.jsx`)

#### **Estado Global**
```javascript
adoptions: []          // Array de mascotas adoptadas
showModal: false       // Visibilidad del modal
currentAnimal: null    // Animal actual del modal
```

#### **Funciones**
- `addAdoption(animal)`: Agrega una adopción y muestra modal
- `removeAdoption(id)`: Elimina una adopción
- `closeModal()`: Cierra el modal

#### **¿Por qué usar Context?**
Permite compartir el estado de adopciones entre componentes sin pasar props manualmente:
- `Header` necesita saber cuántas adopciones hay (badge)
- `Card` necesita poder agregar adopciones
- `MyAdoptions` necesita la lista completa
- `AdoptionModal` necesita mostrar/ocultar según estado

---

## 🎨 Sistema de Estilos

### **Arquitectura CSS**
- `index.css`: Estilos globales (reset, header, footer, grid, cards)
- Cada página tiene su propio `.css`
- Sistema de colores principal: `#63fffa` (cyan vibrante)

### **Layout Flexbox**
```css
#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;  /* Empuja el footer abajo */
}
```

### **Características Visuales**
- Header sticky con sombra
- Cards con hover elevado
- Animaciones suaves (transitions)
- Modal con overlay y animaciones
- Responsive design (mobile-first)

---

## 🔗 Rutas y Parámetros

### **Rutas Estáticas**
```javascript
"/"           → Home
"/adopciones" → MyAdoptions
"/contacto"   → Contact
```

### **Rutas Dinámicas**
```javascript
"/animal/:id" → AnimalDetail
// Ejemplo: /animal/3 muestra la mascota con id=3
```

### **Uso de useParams()**
```javascript
const { id } = useParams();  // Obtiene el :id de la URL
const animal = items.find(item => item.id === parseInt(id));
```

---

## 📊 Flujo de Datos

### **Props (Datos hacia abajo)**
```
App
 ├─ Header (sin props, usa Context)
 ├─ Home
 │   └─ Grid
 │       └─ Card (recibe: item)
 └─ MyAdoptions (sin props, usa Context)
```

### **Context (Estado compartido)**
```
AdoptionProvider (envuelve toda la app)
 ├─ Header (lee: adoptions)
 ├─ Card (usa: addAdoption)
 ├─ AnimalDetail (usa: addAdoption)
 ├─ MyAdoptions (lee: adoptions, usa: removeAdoption)
 └─ AdoptionModal (lee: showModal, currentAnimal)
```

---

## 🚀 Tecnologías Utilizadas

- **React 19.2.0**: Librería UI
- **React Router 6.30.3**: Navegación SPA
- **Vite 7.2.4**: Build tool y dev server
- **CSS puro**: Sin frameworks CSS

---

## 📝 Conceptos Clave de React Usados

### **Hooks**
- `useState`: Estado local de componentes
- `useContext`: Acceso al contexto global
- `useParams`: Parámetros de la URL
- `useNavigate`: Navegación programática
- `useLocation`: Ubicación actual

### **Patrones**
- **Component Composition**: Componentes dentro de componentes
- **Prop Drilling evitado**: Uso de Context API
- **Controlled Components**: Formularios controlados por estado
- **Conditional Rendering**: Renderizado según condiciones

### **Renderizado Condicional**
```javascript
{adoptions.length === 0 ? (
  <EmptyState />  // Si no hay adopciones
) : (
  <AdoptionsList />  // Si hay adopciones
)}
```

---

## 🔍 Casos de Uso

1. **Usuario explora mascotas**
   - Home → Ve todas las mascotas en grid
   - Click en card → Ve detalles completos

2. **Usuario adopta una mascota**
   - Click en "Adoptar" → Modal de confirmación
   - Adopción se guarda en estado global
   - Badge en header se actualiza

3. **Usuario gestiona adopciones**
   - Va a "Mis Adopciones"
   - Ve lista de solicitudes pendientes
   - Puede ver detalles o cancelar

4. **Usuario contacta**
   - Formulario de contacto
   - Validación de campos
   - Mensaje de confirmación

---

## 💡 Mejoras Futuras Sugeridas

1. **Backend**: Conectar a una API real
2. **Persistencia**: LocalStorage o base de datos
3. **Autenticación**: Sistema de usuarios
4. **Filtros**: Buscar por tipo, edad, tamaño
5. **Favoritos**: Guardar mascotas favoritas
6. **Chat**: Sistema de mensajería
7. **Notificaciones**: Avisos de estado de adopción

---

## 📖 Recursos para Aprender Más

- [React Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com)
- [Vite Docs](https://vitejs.dev)
- [Context API](https://react.dev/learn/passing-data-deeply-with-context)
