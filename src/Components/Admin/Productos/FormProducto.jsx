import React, { useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FormProducto.css';
import { useNotification } from '../../Notification/NotificationContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const FormProducto = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { notify } = useNotification();
    const [categorias, setCategorias] = useState([]);
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        precio_x5: '',
        precio_x10: '',
        precio_x20: '',
        precio_x30: '',
        categoria_id: '',
        imagen: '',
        talles: '',
        estado: 'activo'
    });
    const [imagenesAdicionales, setImagenesAdicionales] = useState([]);

    const [error, setError] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [uploadingMultipleImages, setUploadingMultipleImages] = useState(false);

    useEffect(() => {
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

        const fetchProducto = async () => {
            if (id) {
                try {
                    const response = await fetch(`${API_URL}/endpoints/productos/read_one.php?id=${id}`);
                    const data = await response.json();
                    if (data.status === 'success' && data.data) {
                        setFormData(data.data);
                        // Cargar imágenes adicionales si existen
                        if (data.data.imagenes_adicionales) {
                            setImagenesAdicionales(data.data.imagenes_adicionales);
                        }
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

            const response = await fetch(`${API_URL}/endpoints/productos/upload_image.php`, {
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

    const uploadMultipleImages = async (files) => {
        if (!id) {
            setError('Primero debes guardar el producto para agregar imágenes adicionales');
            return;
        }

        try {
            setUploadingMultipleImages(true);
            const formData = new FormData();
            formData.append('producto_id', id);
            
            Array.from(files).forEach(file => {
                formData.append('imagenes[]', file);
            });

            const response = await fetch(`${API_URL}/endpoints/productos/upload_multiple_images.php`, {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            if (data.status === 'success') {
                setImagenesAdicionales(prev => [...prev, ...data.data.imagePaths]);
            } else {
                setError(data.message || 'Error al subir las imágenes');
            }
        } catch (err) {
            setError('Error al subir las imágenes');
            console.error('Error:', err);
        } finally {
            setUploadingMultipleImages(false);
        }
    };

    const handleDrop = useCallback(async (e) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            if (files[0].type.startsWith('image/')) {
                if (files.length === 1) {
                    await uploadImage(files[0]);
                } else {
                    await uploadMultipleImages(files);
                }
            } else {
                setError('Por favor, suelta solo archivos de imagen');
            }
        }
    }, [id]);

    const handleFileInput = async (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            if (files.length === 1) {
                await uploadImage(files[0]);
            } else {
                await uploadMultipleImages(files);
            }
        }
    };

    const handleMultipleImagesInput = async (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            await uploadMultipleImages(files);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = id 
                ? `${API_URL}/endpoints/productos/update.php?id=${id}`
                : `${API_URL}/endpoints/productos/create.php`;
            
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
                if (!id) {
                    // Limpiar el formulario después de crear un producto nuevo
                    setFormData({
                        nombre: '',
                        descripcion: '',
                        precio: '',
                        precio_x5: '',
                        precio_x10: '',
                        precio_x20: '',
                        precio_x30: '',
                        categoria_id: '',
                        imagen: '',
                        talles: '',
                        estado: 'activo'
                    });
                    setImagenesAdicionales([]);
                    setError(null);
                    notify('Producto creado correctamente', { type: 'success' });
                    return;
                } else {
                    notify('Producto actualizado correctamente', { type: 'success' });
                    navigate('/admin/productos');
                }
            } else {
                setError(data.message || `Error al ${id ? 'actualizar' : 'crear'} el producto`);
                notify(data.message || 'Ocurrió un error', { type: 'error' });
            }
        } catch (err) {
            setError(`Error al ${id ? 'actualizar' : 'crear'} el producto`);
            console.error('Error:', err);
            notify('Error al guardar el producto', { type: 'error' });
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
                    <label htmlFor="precio">Precio Unitario:</label>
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
                    <label htmlFor="precio_x5">Precio por 5 unidades:</label>
                    <input
                        type="number"
                        id="precio_x5"
                        name="precio_x5"
                        value={formData.precio_x5}
                        onChange={handleChange}
                        step="0.01"
                        placeholder="Opcional"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="precio_x10">Precio por 10 unidades:</label>
                    <input
                        type="number"
                        id="precio_x10"
                        name="precio_x10"
                        value={formData.precio_x10}
                        onChange={handleChange}
                        step="0.01"
                        placeholder="Opcional"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="precio_x20">Precio por 20 unidades:</label>
                    <input
                        type="number"
                        id="precio_x20"
                        name="precio_x20"
                        value={formData.precio_x20}
                        onChange={handleChange}
                        step="0.01"
                        placeholder="Opcional"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="precio_x30">Precio por 30 unidades:</label>
                    <input
                        type="number"
                        id="precio_x30"
                        name="precio_x30"
                        value={formData.precio_x30}
                        onChange={handleChange}
                        step="0.01"
                        placeholder="Opcional"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="talles">Talles (separados por comas):</label>
                    <input
                        type="text"
                        id="talles"
                        name="talles"
                        value={formData.talles}
                        onChange={handleChange}
                        placeholder="Ej: XS, S, M, L, XL"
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
                    <label>Imagen Principal:</label>
                    <div
                        className={`image-drop-zone ${isDragging ? 'dragging' : ''} ${formData.imagen ? 'has-image' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        {formData.imagen ? (
                            <div className="image-preview">
                                <img 
                                    src={`${API_URL}/${formData.imagen}`} 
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

                {id && (
                    <div className="form-group">
                        <label>Imágenes Adicionales:</label>
                        <div className="multiple-images-container">
                            <div className="additional-images-preview">
                                {imagenesAdicionales.map((imagen, index) => (
                                    <div key={index} className="additional-image-item">
                                        <img 
                                            src={`${API_URL}/${imagen}`} 
                                            alt={`Imagen adicional ${index + 1}`} 
                                        />
                                        <button 
                                            type="button" 
                                            className="btn-danger"
                                            onClick={() => {
                                                setImagenesAdicionales(prev => 
                                                    prev.filter((_, i) => i !== index)
                                                );
                                            }}
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <div className="multiple-images-upload">
                                <input
                                    type="file"
                                    id="imagenes-adicionales"
                                    accept="image/*"
                                    multiple
                                    onChange={handleMultipleImagesInput}
                                    style={{ display: 'none' }}
                                />
                                <label htmlFor="imagenes-adicionales" className="upload-label">
                                    {uploadingMultipleImages ? (
                                        'Subiendo imágenes...'
                                    ) : (
                                        <>
                                            Agregar más imágenes<br />
                                            <span className="upload-button">Seleccionar imágenes</span>
                                        </>
                                    )}
                                </label>
                            </div>
                        </div>
                    </div>
                )}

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

                {error && <div className="error-message">{error}</div>}

                <button type="submit" className="btn-primary">
                    {id ? 'Actualizar Producto' : 'Crear Producto'}
                </button>
            </form>
        </div>
    );
};

export default FormProducto; 