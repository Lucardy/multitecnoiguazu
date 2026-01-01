import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ListaCategorias.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const ListaCategorias = () => {
    const navigate = useNavigate();
    const [categorias, setCategorias] = useState([]);
    const [error, setError] = useState(null);

    const fetchCategorias = async () => {
        try {
            const response = await fetch(`${API_URL}/endpoints/categorias/read.php`);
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

    const handleEliminar = async (id) => {
        if (!window.confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
            return;
        }

        try {
            const response = await fetch(`${API_URL}/endpoints/categorias/delete.php?id=${id}`, {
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

    if (error) return <div className="error">{error}</div>;

    return (
        <div className="categorias-lista">
            <div className="categorias-header">
                <h2>Categorías</h2>
            </div>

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
                                    onClick={() => navigate(`/admin/categorias/editar/${categoria.id}`)}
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
        </div>
    );
};

export default ListaCategorias; 