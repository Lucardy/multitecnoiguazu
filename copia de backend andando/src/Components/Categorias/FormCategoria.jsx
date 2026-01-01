import React, { useState, useEffect } from 'react';
import './FormCategoria.css';

const FormCategoria = ({ categoria, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: ''
    });

    useEffect(() => {
        if (categoria) {
            setFormData({
                nombre: categoria.nombre || '',
                descripcion: categoria.descripcion || ''
            });
        }
    }, [categoria]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="form-categoria">
            <h3>{categoria ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
            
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
                    rows="3"
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn-primary">
                    {categoria ? 'Actualizar' : 'Crear'}
                </button>
                <button type="button" onClick={onCancel} className="btn-secondary">
                    Cancelar
                </button>
            </div>
        </form>
    );
};

export default FormCategoria; 