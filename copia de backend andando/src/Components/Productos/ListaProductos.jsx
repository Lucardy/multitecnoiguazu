import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ListaProductos.css';
import FormProducto from './FormProducto';

const ListaProductos = () => {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [productoEditando, setProductoEditando] = useState(null);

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

    const handleCrear = async (formData) => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/productos/create.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.status === 'success') {
                setShowForm(false);
                fetchProductos();
            } else {
                setError(data.message || 'Error al crear el producto');
            }
        } catch (err) {
            setError('Error al crear el producto');
            console.error('Error:', err);
        }
    };

    const handleEditar = async (formData) => {
        try {
            const response = await fetch(`http://localhost/multitecnoiguazu/api/endpoints/productos/update.php?id=${productoEditando.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.status === 'success') {
                setShowForm(false);
                setProductoEditando(null);
                fetchProductos();
            } else {
                setError(data.message || 'Error al actualizar el producto');
            }
        } catch (err) {
            setError('Error al actualizar el producto');
            console.error('Error:', err);
        }
    };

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

    const handleSubmit = (formData) => {
        if (productoEditando) {
            handleEditar(formData);
        } else {
            handleCrear(formData);
        }
    };

    if (error) return <div className="error">{error}</div>;

    return (
        <div className="productos-lista">
            <div className="productos-header">
                <h2>Productos</h2>
                <button 
                    className="btn-primary"
                    onClick={() => {
                        setProductoEditando(null);
                        setShowForm(true);
                    }}
                >
                    Nuevo Producto
                </button>
            </div>

            {showForm ? (
                <FormProducto
                    producto={productoEditando}
                    categorias={categorias}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setProductoEditando(null);
                    }}
                />
            ) : (
                <>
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
                                            onClick={() => {
                                                setProductoEditando(producto);
                                                setShowForm(true);
                                            }}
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
                </>
            )}
        </div>
    );
};

export default ListaProductos; 