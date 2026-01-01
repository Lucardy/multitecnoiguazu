import React from 'react';
import { FaMedal, FaHeadset, FaTools } from 'react-icons/fa';
import './Features.css';

const Features = () => {
    return (
        <section className="features-section">
            <div className="features-container">
                <div className="feature-card">
                    <div className="feature-icon">
                        <FaMedal />
                    </div>
                    <h3>Productos de Calidad</h3>
                    <p>Ofrecemos una amplia selección de productos tecnológicos de las mejores marcas, garantizando la máxima calidad y rendimiento.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <FaHeadset />
                    </div>
                    <h3>Atención Personalizada</h3>
                    <p>Nuestro equipo de expertos está siempre disponible para brindarte la mejor asesoría y ayudarte a encontrar exactamente lo que necesitas.</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <FaTools />
                    </div>
                    <h3>Servicio Post-Venta</h3>
                    <p>Garantizamos un servicio de soporte técnico excepcional y mantenimiento continuo para asegurar el óptimo funcionamiento de tus productos.</p>
                </div>
            </div>
        </section>
    );
};

export default Features; 