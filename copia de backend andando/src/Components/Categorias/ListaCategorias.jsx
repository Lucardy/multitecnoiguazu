import React, { useState, useEffect } from 'react';
import './ListaCategorias.css';
import FormCategoria from './FormCategoria';

const ListaCategorias = () => {
    const [categorias, setCategorias] = useState([]);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [categoriaEditando, setCategoriaEditando] = useState(null);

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
        fetchCategorias();
    }, []);

    const handleCrear = async (formData) => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/categorias/create.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.status === 'success') {
                setShowForm(false);
                fetchCategorias();
            } else {
                setError(data.message || 'Error al crear la categoría');
            }
        } catch (err) {
            setError('Error al crear la categoría');
            console.error('Error:', err);
        }
    };

    const handleEditar = async (formData) => {
        try {
            const response = await fetch(`http://localhost/multitecnoiguazu/api/endpoints/categorias/update.php?id=${categoriaEditando.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.status === 'success') {
                setShowForm(false);
                setCategoriaEditando(null);
                fetchCategorias();
            } else {
                setError(data.message || 'Error al actualizar la categoría');
            }
        } catch (err) {
            setError('Error al actualizar la categoría');
            console.error('Error:', err);
        }
    };

    const handleEliminar = async (id) => {
        if (!window.confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
            return;
        }

        try {
            const response = await fetch(`http://localhost/multitecnoiguazu/api/endpoints/categorias/delete.php?id=${id}`, {
                method: 'DELETE'
            });

            const data = await response.json();
            if (data.status === 'success') {
                fetchCategorias();
            } else {
                setError(data.message || 'Error al eliminar la categoría');
            }
        } catch (err) {
            setError('Error al eliminar la categoría');
            console.error('Error:', err);
        }
    };

    const handleSubmit = (formData) => {
        if (categoriaEditando) {
            handleEditar(formData);
        } else {
            handleCrear(formData);
        }
    };

    if (error) return <div className="error">{error}</div>;

    return (
        <div className="categorias-lista">
            <div className="categorias-header">
                <h2>Categorías</h2>
                <button 
                    className="btn-primary"
                    onClick={() => {
                        setCategoriaEditando(null);
                        setShowForm(true);
                    }}
                >
                    Nueva Categoría
                </button>
            </div>

            {showForm ? (
                <FormCategoria
                    categoria={categoriaEditando}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setCategoriaEditando(null);
                    }}
                />
            ) : (
                <>
                    {categorias.length === 0 ? (
                        <p>No hay categorías disponibles</p>
                    ) : (
                        <div className="categorias-grid">
                            {categorias.map((categoria) => (
                                <div key={categoria.id} className="categoria-card">
                                    <div className="categoria-info">
                                        <h3>{categoria.nombre}</h3>
                                        {categoria.descripcion && (
                                            <p className="descripcion">{categoria.descripcion}</p>
                                        )}
                                    </div>
                                    <div className="categoria-actions">
                                        <button
                                            className="btn-secondary"
                                            onClick={() => {
                                                setCategoriaEditando(categoria);
                                                setShowForm(true);
                                            }}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="btn-danger"
                                            onClick={() => handleEliminar(categoria.id)}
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

export default ListaCategorias; 