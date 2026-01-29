import { useState } from "react";
import "./Contact.css";

/**
 * Componente Contact: Página de contacto con formulario
 * Permite a los usuarios enviar mensajes de consulta
 */
export default function Contact() {
  // Estado que almacena todos los datos del formulario
  // Es un objeto con 4 propiedades (nombre, email, telefono, mensaje)
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  /**
   * Función que maneja los cambios en cualquier campo del formulario
   * Se ejecuta cada vez que el usuario escribe en un input
   * @param {Event} e - Evento del input
   */
  const handleChange = (e) => {
    // Obtener el nombre y valor del campo que cambió
    const { name, value } = e.target;
    
    // Actualizar solo ese campo específico, manteniendo los demás
    // prev: estado anterior
    // ...prev: copia todas las propiedades anteriores
    // [name]: value: actualiza solo la propiedad que cambió
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Función que maneja el envío del formulario
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = (e) => {
    // Prevenir el comportamiento por defecto (recargar la página)
    e.preventDefault();
    
    // Mostrar mensaje de confirmación (simulación de envío)
    alert(`¡Gracias ${formData.nombre}! Te contactaremos pronto.`);
    
    // Limpiar el formulario (resetear todos los campos a vacío)
    setFormData({ nombre: "", email: "", telefono: "", mensaje: "" });
  };

  return (
    <div className="contact-container">
      {/* Encabezado de la página */}
      <section className="contact-header">
        <h1>Contacta con Nosotros</h1>
        <p>
          ¿Tienes preguntas sobre el proceso de adopción? Estamos aquí para
          ayudarte.
        </p>
      </section>

      {/* Contenido principal: 2 columnas (info de contacto y formulario) */}
      <div className="contact-content">
        {/* Columna izquierda: Información de contacto */}
        <div className="contact-info">
          <h2>Información de Contacto</h2>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <div>
              <strong>Dirección</strong>
              <p>Calle Adopción 123, Madrid, España</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">📞</span>
            <div>
              <strong>Teléfono</strong>
              <p>+34 900 123 456</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">📧</span>
            <div>
              <strong>Email</strong>
              <p>info@petmatch.com</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-icon">🕒</span>
            <div>
              <strong>Horario</strong>
              <p>Lunes a Viernes: 9:00 - 18:00</p>
              <p>Sábados: 10:00 - 14:00</p>
            </div>
          </div>
        </div>

        {/* Columna derecha: Formulario de contacto */}
        {/* onSubmit: ejecuta handleSubmit cuando se envía el formulario */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Envíanos un Mensaje</h2>

          {/* Campo de nombre */}
          <div className="form-group">
            <label htmlFor="nombre">Nombre Completo *</label>
            <input
              type="text"
              id="nombre"
              name="nombre" // Importante: debe coincidir con la propiedad en formData
              value={formData.nombre} // Valor controlado por React
              onChange={handleChange} // Actualiza el estado al escribir
              required // Campo obligatorio (validación HTML5)
            />
          </div>

          {/* Campo de email */}
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email" // Validación automática de formato de email
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Campo de teléfono (opcional) */}
          <div className="form-group">
            <label htmlFor="telefono">Teléfono</label>
            <input
              type="tel" // Tipo teléfono (en móviles muestra teclado numérico)
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              // Sin required: este campo es opcional
            />
          </div>

          {/* Campo de mensaje */}
          <div className="form-group">
            <label htmlFor="mensaje">Mensaje *</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="5" // Altura inicial del textarea
              value={formData.mensaje}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Botón de envío */}
          <button type="submit" className="submit-btn">
            Enviar Mensaje
          </button>
        </form>
      </div>
    </div>
  );
}
