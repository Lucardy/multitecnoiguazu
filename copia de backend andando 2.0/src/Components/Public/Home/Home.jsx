import React from 'react';
import Hero from './Hero/Hero';
import CategoriasCarousel from './CategoriasCarousel/CategoriasCarousel';
import DestacadosMarcas from './DestacadosMarcas/DestacadosMarcas';
import ProductosCategoria from './ProductosCategoria/ProductosCategoria';
import Contacto from './Contacto/Contacto';
import VentaNotificacion from './VentaNotificacion/VentaNotificacion';
import Features from './Features/Features';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            <VentaNotificacion />
            <Hero />
            <CategoriasCarousel />
            <Features />
            <DestacadosMarcas useAlternateImages={false} />
            <ProductosCategoria />
            <DestacadosMarcas useAlternateImages={true} />
            <Contacto />
        </div>
    );
};

export default Home; 