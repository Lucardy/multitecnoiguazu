import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Hero from './Hero/Hero';
import CategoriasCarousel from './CategoriasCarousel/CategoriasCarousel';
import DestacadosMarcas from './DestacadosMarcas/DestacadosMarcas';
import ProductosCategoria from './ProductosCategoria/ProductosCategoria';
import Contacto from './Contacto/Contacto';
import VentaNotificacion from './VentaNotificacion/VentaNotificacion';
import Features from './Features/Features';
import imagen1 from '../../../assets/perfumes.jpeg';
import imagen2 from '../../../assets/games.jpeg';
import imagen3 from '../../../assets/accesoriosparamoto.jpeg';
import imagen4 from '../../../assets/vapeadores.jpeg';
import imagen5 from '../../../assets/sonido.jpeg';
import imagen6 from '../../../assets/electrodomesticos.jpeg';
import './Home.css';

const Home = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (location.state && location.state.scrollToContacto) {
            const contactoSection = document.getElementById('contacto-section');
            if (contactoSection) {
                contactoSection.scrollIntoView({ behavior: 'smooth' });
            }
            // Limpiar el estado para evitar scrolls futuros no deseados
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location, navigate]);

    return (
        <div className="home">
            <VentaNotificacion />
            <Hero />
            <CategoriasCarousel />
            <Features />
            <ProductosCategoria categoriaNombre="Accesorios Para Moto" />
            <ProductosCategoria categoriaNombre="Electrodomésticos " />
            <DestacadosMarcas images={[imagen1, imagen2]} categoriasIds={["14", "16"]} />            
            <ProductosCategoria categoriaNombre="Perfumes Arabes" />
            <DestacadosMarcas images={[imagen3, imagen4]} categoriasIds={["12", "15"]} />
            <ProductosCategoria categoriaNombre="Cigarrillos Electrónicos (Vapeadores)" />
            <ProductosCategoria categoriaNombre="Gamer" />
            <DestacadosMarcas images={[imagen5, imagen6]} categoriasIds={["17", "13"]} />
            <ProductosCategoria categoriaNombre="Sonido E Iluminación " />
            <Contacto />
        </div>
    );
};

export default Home; 