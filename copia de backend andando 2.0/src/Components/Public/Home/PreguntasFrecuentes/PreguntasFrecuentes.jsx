import React from 'react';
import './PreguntasFrecuentes.css';

const mediosPago = [
  'https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png',
  'https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png',
  'https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo_%282018%29.svg',
  'https://seeklogo.com/images/T/tarjeta-naranja-logo-6B5A6B6B2E-seeklogo.com.png',
  'https://upload.wikimedia.org/wikipedia/commons/2/2a/Cabal_logo.svg',
  'https://www.pagofacil.com.ar/assets/img/logo-pagofacil.svg',
  'https://www.rapipago.com.ar/assets/img/logo-rapipago.svg',
  'https://www.tarjetashopping.com.ar/assets/img/logo-tarjeta-shopping.svg',
  'https://http2.mlstatic.com/frontend-assets/ui-navigation/5.22.6/mercado-pago/logo__large_plus.png',
];

const PreguntasFrecuentes = () => {
  return (
    <section className="faq-section">
      <h2 className="faq-title">Preguntas Frecuentes</h2>

      <div className="faq-item">
        <div className="faq-question">¿Cuáles son las formas de pago? / Formas de pago</div>
        <div className="faq-answer">
          Disponemos de los siguientes medios de pago:
          <div className="faq-medios-pago">
            <img src="/mediospago/medios-todos.jpg" alt="Medios de pago" className="faq-mp-img-todos" />
          </div>
        </div>
      </div>


      <div className="faq-item">
        <div className="faq-question">¿Cómo se realizan los envíos?</div>
        <div className="faq-answer">
          Trabajamos con:
          <div className="faq-envio-logos">
            <div className="faq-envio-logo">
              <img src="/mediospago/correoargentino.jpg" alt="Correo Argentino" />
            </div>
            <div className="faq-envio-logo">
              <img src="/mediospago/viacargo.jpg" alt="Viacargo" />
            </div>
          </div>
          <div style={{marginTop: '0.5rem'}}>
            Podés hacer el seguimiento de tu envío en:<br />
            <a href="https://www.correoargentino.com.ar/formularios/e-commerce" target="_blank" rel="noopener noreferrer">
              https://www.correoargentino.com.ar/formularios/e-commerce
            </a>
          </div>
        </div>
      </div>

      <div className="faq-item">
        <div className="faq-question">¿Dónde puedo recibir mi pedido?</div>
        <div className="faq-answer">
          Realizamos envíos a todo el país.
        </div>
      </div>

      <div className="faq-item">
        <div className="faq-question">¿Cuánto tarda en llegar el pedido?</div>
        <div className="faq-answer">
          El tiempo de entrega dependerá del tipo de envío seleccionado. En general, la demora es de entre 3 y 7 días hábiles luego de acreditado el pago.
        </div>
      </div>
    </section>
  );
};

export default PreguntasFrecuentes; 