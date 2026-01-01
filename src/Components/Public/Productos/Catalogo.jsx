import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './Catalogo.css';
import TarjetaProducto from './TarjetaProducto';
import FiltrosCatalogo from './FiltrosCatalogo';

// Verificar que las variables de entorno se están cargando
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';
const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost/multitecnoiguazu';

console.log('Variables de entorno:');
console.log('API_URL:', API_URL);
console.log('BASE_URL:', BASE_URL);
console.log('Todas las variables de entorno:', import.meta.env);

const Catalogo = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const categoriaParam = queryParams.get('categoria') || 'todas';

    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categoriaParam);
    const [orden, setOrden] = useState('nombre');
    const [busqueda, setBusqueda] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        cargarCategorias();
        cargarProductos();
    }, []);

    // Si cambia la URL (por navegación interna), actualiza el filtro
    useEffect(() => {
        setCategoriaSeleccionada(categoriaParam);
    }, [categoriaParam]);

    const cargarCategorias = async () => {
        try {
            const ts = Date.now();
            console.log('Intentando cargar categorías desde:', `${API_URL}/endpoints/categorias/read.php?ts=${ts}`);
            const response = await fetch(`${API_URL}/endpoints/categorias/read.php?ts=${ts}`, { cache: 'no-store' });
            console.log('Respuesta status:', response.status);
            const text = await response.text();
            console.log('Respuesta texto:', text);
            
            // Limpiar el texto de cualquier HTML antes del JSON
            const jsonStart = text.indexOf('{');
            const jsonText = jsonStart !== -1 ? text.substring(jsonStart) : text;
            
            const data = JSON.parse(jsonText);
            if (data.status === 'success') {
                setCategorias(data.data);
            } else {
                console.error('Error al cargar categorías:', data.message);
            }
        } catch (error) {
            console.error('Error al parsear JSON:', error);
        }
    };

    const cargarProductos = async () => {
        try {
            const ts = Date.now();
            console.log('Intentando cargar productos desde:', `${API_URL}/endpoints/productos/read.php?ts=${ts}`);
            const response = await fetch(`${API_URL}/endpoints/productos/read.php?ts=${ts}`, { cache: 'no-store' });
            console.log('Respuesta status:', response.status);
            const text = await response.text();
            console.log('Respuesta texto:', text);
            
            // Limpiar el texto de cualquier HTML antes del JSON
            const jsonStart = text.indexOf('{');
            const jsonText = jsonStart !== -1 ? text.substring(jsonStart) : text;
            
            const data = JSON.parse(jsonText);
            if (data.status === 'success') {
                setProductos(data.data);
            } else {
                console.error('Error al cargar productos:', data.message);
            }
        } catch (error) {
            console.error('Error al parsear JSON:', error);
        }
    };

    const productosFiltrados = productos
        .filter(producto => 
            (categoriaSeleccionada === 'todas' || producto.categoria_id.toString() === categoriaSeleccionada)
            && producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
        )
        .sort((a, b) => {
            switch (orden) {
                case 'nombre':
                    return a.nombre.localeCompare(b.nombre);
                case 'precio-asc':
                    return a.precio - b.precio;
                case 'precio-desc':
                    return b.precio - a.precio;
                default:
                    return 0;
            }
        });

    if (error) return <div className="catalogo-mtiguazu-error">{error}</div>;

    return (
        <div className="catalogo-mtiguazu-root">
            <div className="catalogo-mtiguazu-layout">
                <FiltrosCatalogo
                    busqueda={busqueda}
                    setBusqueda={setBusqueda}
                    categoriaSeleccionada={categoriaSeleccionada}
                    setCategoriaSeleccionada={setCategoriaSeleccionada}
                    categorias={categorias}
                    orden={orden}
                    setOrden={setOrden}
                />
                <section className="catalogo-mtiguazu-productos">
                    <div className="catalogo-mtiguazu-grid">
                        {productosFiltrados.length === 0 ? (
                            <p>No hay productos disponibles</p>
                        ) : (
                            productosFiltrados.map(producto => (
                                <TarjetaProducto key={producto.id} producto={producto} apiUrl={API_URL} />
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Catalogo; 