import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './VentaNotificacion.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const VentaNotificacion = () => {
    const [notificacion, setNotificacion] = useState(null);
    const [productos, setProductos] = useState([]);

    const nombres = [
        'Juan', 'María', 'Carlos', 'Ana', 'Pedro', 'Laura', 'Miguel', 'Sofía',
        'José', 'Lucía', 'Fernando', 'Carmen', 'Roberto', 'Isabel', 'Diego', 'Patricia'
    ];

    const apellidos = [
        'González', 'Rodríguez', 'Martínez', 'López', 'García', 'Pérez', 'Sánchez',
        'Ramírez', 'Torres', 'Flores', 'Rivera', 'Morales', 'Castro', 'Ortiz', 'Silva'
    ];

    const provincias = [
        'Buenos Aires', 'Córdoba', 'Santa Fe', 'Mendoza', 'Tucumán', 'Salta',
        'Entre Ríos', 'Misiones', 'Corrientes', 'Chaco', 'Formosa', 'Santiago del Estero'
    ];

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const response = await fetch(`${API_URL}/endpoints/productos/read.php`);
                const text = await response.text();
                
                // Limpiar el texto de cualquier HTML antes del JSON
                const jsonStart = text.indexOf('{');
                const jsonText = jsonStart !== -1 ? text.substring(jsonStart) : text;
                
                const data = JSON.parse(jsonText);
                if (data.status === 'success') {
                    const productosActivos = data.data.filter(p => p.estado === 'activo');
                    setProductos(productosActivos);
                } else {
                    console.error('Error al cargar productos:', data.message);
                }
            } catch (error) {
                console.error('Error al cargar productos:', error);
            }
        };

        cargarProductos();
    }, []);

    useEffect(() => {
        const mostrarNotificacion = () => {
            if (productos.length === 0) return;

            const nombre = nombres[Math.floor(Math.random() * nombres.length)];
            const apellido = apellidos[Math.floor(Math.random() * apellidos.length)];
            const provincia = provincias[Math.floor(Math.random() * provincias.length)];
            const producto = productos[Math.floor(Math.random() * productos.length)];

            setNotificacion({
                nombre: `${nombre} ${apellido}`,
                provincia,
                producto: producto.nombre,
                imagen: producto.imagen
            });

            // Ocultar la notificación después de 6 segundos
            setTimeout(() => {
                setNotificacion(null);
            }, 4000);
        };

        // Mostrar la primera notificación después de 3 segundos
        const primerTimeout = setTimeout(mostrarNotificacion, 2000);
        // Configurar el intervalo para mostrar notificaciones cada 30 segundos
        const intervalo = setInterval(mostrarNotificacion, 6000);

        return () => {
            clearTimeout(primerTimeout);
            clearInterval(intervalo);
        };
    }, [productos]);

    if (!notificacion) return null;

    const imagenUrl = notificacion.imagen
        ? `${API_URL}/${notificacion.imagen}`
        : 'https://via.placeholder.com/80x80?text=Sin+imagen';

    return (
        <div className="venta-notificacion">
            <div className="notificacion-contenido">
                <img src={imagenUrl} alt={notificacion.producto} className="notificacion-icono" />
                <div className="notificacion-texto">
                    <strong>{notificacion.nombre} de {notificacion.provincia}</strong>
                    <strong>compró {notificacion.producto}</strong>
                </div>
            </div>
        </div>
    );
};

export default VentaNotificacion; 