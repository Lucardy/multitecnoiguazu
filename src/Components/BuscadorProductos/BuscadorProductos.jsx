import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './BuscadorProductos.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const BuscadorProductos = ({ className = '', placeholder = 'Buscar productos...' }) => {
    const [busqueda, setBusqueda] = useState('');
    const [productos, setProductos] = useState([]);
    const [resultados, setResultados] = useState([]);
    const [mostrarResultados, setMostrarResultados] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        try {
            const response = await fetch(`${API_URL}/endpoints/productos/read.php`);
            const text = await response.text();
            const jsonStart = text.indexOf('{');
            const jsonText = jsonStart !== -1 ? text.substring(jsonStart) : text;
            const data = JSON.parse(jsonText);
            
            if (data.status === 'success') {
                setProductos(data.data);
            }
        } catch (error) {
            console.error('Error al cargar productos:', error);
        }
    };

    const handleBusqueda = (e) => {
        const valor = e.target.value;
        setBusqueda(valor);

        if (valor.length > 0) {
            const resultadosFiltrados = productos
                .filter(producto => 
                    producto.nombre.toLowerCase().includes(valor.toLowerCase())
                )
                .slice(0, 5); // Limitamos a 5 resultados
            setResultados(resultadosFiltrados);
            setMostrarResultados(true);
        } else {
            setResultados([]);
            setMostrarResultados(false);
        }
    };

    const handleProductoClick = (productoId) => {
        setBusqueda('');
        setMostrarResultados(false);
        navigate(`/productos/${productoId}`);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (busqueda.trim()) {
            navigate(`/catalogo?busqueda=${encodeURIComponent(busqueda)}`);
            setBusqueda('');
            setMostrarResultados(false);
        }
    };

    return (
        <div className={`buscador-productos ${className}`}>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={busqueda}
                    onChange={handleBusqueda}
                    placeholder={placeholder}
                    className="buscador-input"
                />
                {mostrarResultados && resultados.length > 0 && (
                    <div className="resultados-busqueda">
                        {resultados.map(producto => (
                            <div
                                key={producto.id}
                                className="resultado-item"
                                onClick={() => handleProductoClick(producto.id)}
                            >
                                {producto.imagen ? (
                                    <img 
                                        src={`${API_URL}/${producto.imagen}`}
                                        alt={producto.nombre}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = `${API_URL}/placeholder.jpg`;
                                        }}
                                    />
                                ) : (
                                    <div className="placeholder-imagen">
                                        <span>Sin imagen</span>
                                    </div>
                                )}
                                <div className="resultado-info">
                                    <h4>{producto.nombre}</h4>
                                    <p>${producto.precio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </form>
        </div>
    );
};

export default BuscadorProductos; 