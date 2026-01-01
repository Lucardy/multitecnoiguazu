import React from 'react';
import './Contacto.css';
import { FaWhatsapp, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram } from 'react-icons/fa';

const Contacto = () => {
  return (
    <section className="contacto-section" id="contacto-section">
      <h2 className="contacto-titulo">CONTACTANOS</h2>
      
      <div className="contacto-container">
        <div className="contacto-info">
          <div className="contacto-card">
            <div className="contacto-icon">
              <FaWhatsapp />
            </div>
            <div className="contacto-details">
              <h3>WhatsApp</h3>
              <p>+54 9 3757 68-2192</p>
              <a 
                href="https://api.whatsapp.com/send/?phone=5493757682192" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contacto-link"
              >
                Enviar mensaje
              </a>
            </div>
          </div>

          <div className="contacto-card">
            <div className="contacto-icon">
              <FaMapMarkerAlt />
            </div>
            <div className="contacto-details">
              <h3>Ubicación</h3>
              <p>Avenida Brasil 50</p>
              <p>Puerto Iguazú, Misiones</p>
              <a 
                href="https://maps.google.com/?q=Avenida+Brasil+50+Puerto+Iguazu" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="contacto-link"
              >
                Ver en Google Maps
              </a>
            </div>
          </div>

          <div className="contacto-card">
            <div className="contacto-icon">
              <FaClock />
            </div>
            <div className="contacto-details">
              <h3>Horarios</h3>
              <p>Lunes a Viernes: 9:00 - 18:00</p>
              <p>Sábados: 9:00 - 13:00</p>
              <p>Domingos: Cerrado</p>
            </div>
          </div>
        </div>

        <div className="contacto-social">
          <h3>Seguinos en redes sociales</h3>
          <div className="social-links">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link facebook"
            >
              <FaFacebook />
              <span>Facebook</span>
            </a>
            <a 
              href="https://www.instagram.com/multitecno.iguazu/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-link instagram"
            >
              <FaInstagram />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto; 