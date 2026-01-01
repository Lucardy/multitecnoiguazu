import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FormCategoria.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const FormCategoria = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        estado: 'activo'
    });

    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategoria = async () => {
            if (id) {
                try {
                    const response = await fetch(`${API_URL}/endpoints/categorias/read_one.php?id=${id}`);
                    const data = await response.json();
                    if (data.status === 'success' && data.data) {
                        setFormData(data.data);
                    } else {
                        setError(data.message || 'Error al cargar la categoría');
                    }
                } catch (err) {
                    setError('Error al cargar la categoría');
                    console.error('Error:', err);
                }
            }
        };

        fetchCategoria();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = id 
                ? `${API_URL}/endpoints/categorias/update.php?id=${id}`
                : `${API_URL}/endpoints/categorias/create.php`;
            
            const method = id ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (data.status === 'success') {
                navigate('/admin/categorias');
            } else {
                setError(data.message || `Error al ${id ? 'actualizar' : 'crear'} la categoría`);
            }
        } catch (err) {
            setError(`Error al ${id ? 'actualizar' : 'crear'} la categoría`);
            console.error('Error:', err);
        }
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit} className="categoria-form">
                <div className="form-group">
                    <label htmlFor="nombre">Nombre:</label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="descripcion">Descripción:</label>
                    <textarea
                        id="descripcion"
                        name="descripcion"
                        value={formData.descripcion}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="estado">Estado:</label>
                    <select
                        id="estado"
                        name="estado"
                        value={formData.estado}
                        onChange={handleChange}
                    >
                        <option value="activo">Activo</option>
                        <option value="inactivo">Inactivo</option>
                    </select>
                </div>

                {error && <div className="error">{error}</div>}

                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {id ? 'Actualizar' : 'Crear'} Categoría
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => navigate('/admin/categorias')}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormCategoria; 