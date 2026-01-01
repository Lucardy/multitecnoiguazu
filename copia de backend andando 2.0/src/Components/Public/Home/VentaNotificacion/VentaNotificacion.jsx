import React, { useState, useEffect } from 'react';
import './VentaNotificacion.css';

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
        // Obtener productos del catálogo
        fetch('http://localhost/multitecnoiguazu/api/endpoints/productos/read.php')
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    setProductos(data.data);
                }
            })
            .catch(error => console.error('Error al cargar productos:', error));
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
            }, 6000);
        };

        // Mostrar la primera notificación después de 3 segundos
        const primerTimeout = setTimeout(mostrarNotificacion, 3000);

        // Configurar el intervalo para mostrar notificaciones cada 30 segundos
        const intervalo = setInterval(mostrarNotificacion, 30000);

        return () => {
            clearTimeout(primerTimeout);
            clearInterval(intervalo);
        };
    }, [productos]);

    if (!notificacion) return null;

    return (
        <div className="venta-notificacion">
            <div className="notificacion-contenido">
                <img src={notificacion.imagen} alt={notificacion.producto} className="notificacion-icono" />
                <div className="notificacion-texto">
                    <strong>{notificacion.nombre} de {notificacion.provincia}</strong>
                    <strong>compró {notificacion.producto}</strong>
                </div>
            </div>
        </div>
    );
};

export default VentaNotificacion; 