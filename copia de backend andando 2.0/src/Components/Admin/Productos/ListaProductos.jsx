import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './ListaProductos.css';

const ListaProductos = () => {
    const navigate = useNavigate();
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [error, setError] = useState(null);

    const fetchProductos = async () => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/productos/read.php');
            const data = await response.json();
            if (data.status === 'success' && data.data) {
                setProductos(data.data);
            } else {
                setError(data.message || 'Error al cargar los productos');
            }
        } catch (err) {
            setError('Error al cargar los productos');
            console.error('Error:', err);
        }
    };

    const fetchCategorias = async () => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/categorias/read.php');
            const data = await response.json();
            if (data.status === 'success' && data.data) {
                setCategorias(data.data);
            } else {
                setError(data.message || 'Error al cargar las categorías');
            }
        } catch (err) {
            setError('Error al cargar las categorías');
            console.error('Error:', err);
        }
    };

    useEffect(() => {
        fetchProductos();
        fetchCategorias();
    }, []);

    const handleEliminar = async (id) => {
        if (!window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
            return;
        }

        try {
            const response = await fetch(`http://localhost/multitecnoiguazu/api/endpoints/productos/delete.php?id=${id}`, {
                method: 'DELETE'
            });

            const data = await response.json();
            if (data.status === 'success') {
                fetchProductos();
            } else {
                setError(data.message || 'Error al eliminar el producto');
            }
        } catch (err) {
            setError('Error al eliminar el producto');
            console.error('Error:', err);
        }
    };

    if (error) return <div className="error">{error}</div>;

    return (
        <div className="productos-lista">
            <div className="productos-header">
                <h2>Productos</h2>
            </div>

            {productos.length === 0 ? (
                <p>No hay productos disponibles</p>
            ) : (
                <div className="productos-grid">
                    {productos.map((producto) => (
                        <div key={producto.id} className="producto-card">
                            {producto.imagen && (
                                <img 
                                    src={`http://localhost/multitecnoiguazu/api/${producto.imagen}`}
                                    alt={producto.nombre}
                                    className="producto-imagen"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'https://via.placeholder.com/300x200?text=Sin+imagen';
                                    }}
                                />
                            )}
                            <div className="producto-info">
                                <h3>{producto.nombre}</h3>
                                <p className="categoria">{producto.categoria_nombre}</p>
                                <p className="precio">${producto.precio}</p>
                                {producto.descripcion && (
                                    <p className="descripcion">{producto.descripcion}</p>
                                )}
                            </div>
                            <div className="producto-actions">
                                <button
                                    className="btn-secondary"
                                    onClick={() => navigate(`/admin/productos/editar/${producto.id}`)}
                                >
                                    Editar
                                </button>
                                <button
                                    className="btn-danger"
                                    onClick={() => handleEliminar(producto.id)}
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ListaProductos; 