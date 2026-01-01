import React from 'react';
import './PreguntasFrecuentes.css';

const PreguntasFrecuentes = () => {
  const faqItems = [
    {
      question: "¿Cuáles son las formas de pago?",
      answer: (
        <div className="faq-answer">
          Disponemos de los siguientes medios de pago:
          <div className="faq-medios-pago">
            <img src="/mediospago/medios-todos.jpg" alt="Medios de pago" className="faq-mp-img-todos" />
          </div>
        </div>
      )
    },
    {
      question: "¿Cómo se realizan los envíos?",
      answer: (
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
          <div style={{marginTop: '1rem'}}>
            Podés hacer el seguimiento de tu envío en:
            <br />
            <a href="https://www.correoargentino.com.ar/formularios/e-commerce" 
               target="_blank" 
               rel="noopener noreferrer">
              https://www.correoargentino.com.ar/formularios/e-commerce
            </a>
          </div>
        </div>
      )
    },
    {
      question: "¿Dónde puedo recibir mi pedido?",
      answer: "Realizamos envíos a todo el país."
    },
    {
      question: "¿Cuánto tarda en llegar el pedido?",
      answer: "El tiempo de entrega dependerá del tipo de envío seleccionado. En general, la demora es de entre 3 y 7 días hábiles luego de acreditado el pago."
    }
  ];

  return (
    <section className="faq-section">
      <h2 className="faq-title">Preguntas Frecuentes</h2>

      {faqItems.map((item, index) => {
        // Ocultar temporalmente la pregunta sobre formas de pago
        if (item.question === "¿Cuáles son las formas de pago?") {
          return null;
        }
        
        return (
          <div key={index} className="faq-item">
            <div className="faq-question">
              {item.question}
            </div>
            <div className="faq-answer">
              {item.answer}
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default PreguntasFrecuentes; 