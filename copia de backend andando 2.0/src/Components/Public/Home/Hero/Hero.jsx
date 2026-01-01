import React, { useState, useEffect } from 'react';
import './Hero.css';
import portada1 from '../../../../assets/portada1.jpg';
import portada2 from '../../../../assets/portada2.jpg';
import portada3 from '../../../../assets/portada3.png';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: portada1,
            title: 'Tecnología de Vanguardia',
            subtitle: 'Descubre nuestra selección de productos de última generación',
            cta: 'Ver Catálogo'
        },
        {
            image: portada2,
            title: 'Calidad Garantizada',
            subtitle: 'Productos seleccionados con los más altos estándares de calidad',
            cta: 'Conoce Más'
        },
        {
            image: portada3,
            title: 'Soporte Experto',
            subtitle: 'Asesoramiento personalizado para encontrar lo que necesitas',
            cta: 'Contáctanos'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="hero">
            <div className="hero-slider">
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                        style={{
                            backgroundImage: `url(${slide.image})`,
                            transform: `translateX(${(index - currentSlide) * 100}%)`
                        }}
                    >
                        <div className="hero-content">
                            <h1>{slide.title}</h1>
                            <p>{slide.subtitle}</p>
                            <button className="hero-cta">{slide.cta}</button>
                        </div>
                    </div>
                ))}
            </div>
            
            <button className="hero-nav prev" onClick={prevSlide}>
                <span>❮</span>
            </button>
            <button className="hero-nav next" onClick={nextSlide}>
                <span>❯</span>
            </button>

            <div className="hero-dots">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Hero; 