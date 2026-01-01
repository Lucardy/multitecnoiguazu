import React, { useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FormProducto.css';

const FormProducto = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [categorias, setCategorias] = useState([]);
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria_id: '',
        imagen: '',
        estado: 'activo'
    });

    const [error, setError] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);

    useEffect(() => {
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

        const fetchProducto = async () => {
            if (id) {
                try {
                    const response = await fetch(`http://localhost/multitecnoiguazu/api/endpoints/productos/read_one.php?id=${id}`);
                    const data = await response.json();
                    if (data.status === 'success' && data.data) {
                        setFormData(data.data);
                    } else {
                        setError(data.message || 'Error al cargar el producto');
                    }
                } catch (err) {
                    setError('Error al cargar el producto');
                    console.error('Error:', err);
                }
            }
        };

        fetchCategorias();
        fetchProducto();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const uploadImage = async (file) => {
        try {
            setUploadingImage(true);
            const formData = new FormData();
            formData.append('imagen', file);

            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/productos/upload_image.php', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            if (data.status === 'success') {
                setFormData(prev => ({
                    ...prev,
                    imagen: data.data.imagePath
                }));
            } else {
                setError(data.message || 'Error al subir la imagen');
            }
        } catch (err) {
            setError('Error al subir la imagen');
            console.error('Error:', err);
        } finally {
            setUploadingImage(false);
        }
    };

    const handleDrop = useCallback(async (e) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            await uploadImage(file);
        } else {
            setError('Por favor, suelta solo archivos de imagen');
        }
    }, []);

    const handleFileInput = async (e) => {
        const file = e.target.files[0];
        if (file) {
            await uploadImage(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = id 
                ? `http://localhost/multitecnoiguazu/api/endpoints/productos/update.php?id=${id}`
                : 'http://localhost/multitecnoiguazu/api/endpoints/productos/create.php';
            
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
                navigate('/admin/productos');
            } else {
                setError(data.message || `Error al ${id ? 'actualizar' : 'crear'} el producto`);
            }
        } catch (err) {
            setError(`Error al ${id ? 'actualizar' : 'crear'} el producto`);
            console.error('Error:', err);
        }
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit} className="producto-form">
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
                    <label htmlFor="categoria_id">Categoría:</label>
                    <select
                        id="categoria_id"
                        name="categoria_id"
                        value={formData.categoria_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione una categoría</option>
                        {categorias.map(categoria => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="precio">Precio:</label>
                    <input
                        type="number"
                        id="precio"
                        name="precio"
                        value={formData.precio}
                        onChange={handleChange}
                        step="0.01"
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
                    <label>Imagen:</label>
                    <div
                        className={`image-drop-zone ${isDragging ? 'dragging' : ''} ${formData.imagen ? 'has-image' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        {formData.imagen ? (
                            <div className="image-preview">
                                <img 
                                    src={`http://localhost/multitecnoiguazu/api/${formData.imagen}`} 
                                    alt="Vista previa" 
                                />
                                <button 
                                    type="button" 
                                    className="btn-danger"
                                    onClick={() => setFormData(prev => ({ ...prev, imagen: '' }))}
                                >
                                    Eliminar imagen
                                </button>
                            </div>
                        ) : (
                            <>
                                <input
                                    type="file"
                                    id="imagen"
                                    accept="image/*"
                                    onChange={handleFileInput}
                                    style={{ display: 'none' }}
                                />
                                <label htmlFor="imagen" className="upload-label">
                                    {uploadingImage ? (
                                        'Subiendo imagen...'
                                    ) : (
                                        <>
                                            Arrastra una imagen aquí o<br />
                                            <span className="upload-button">Selecciona una imagen</span>
                                        </>
                                    )}
                                </label>
                            </>
                        )}
                    </div>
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
                        {id ? 'Actualizar' : 'Crear'} Producto
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => navigate('/admin/productos')}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormProducto; 