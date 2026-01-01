import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCarrito } from '../../Carrito/CarritoContext';
import { FaArrowLeft, FaShoppingCart, FaCheck, FaTimes } from 'react-icons/fa';
import './ProductoDetalle.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const ProductoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { agregarProducto } = useCarrito();
    const [producto, setProducto] = useState(null);
    const [imagenes, setImagenes] = useState([]);
    const [imagenSeleccionada, setImagenSeleccionada] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducto = async () => {
            try {
                setLoading(true);
                const ts = Date.now();
                const res = await fetch(`${API_URL}/endpoints/productos/read_one.php?id=${id}&ts=${ts}`, { cache: 'no-store' });
                const data = await res.json();
                console.log('Respuesta del servidor:', data);

                if (data.status === 'success' && data.data) {
                    console.log('Datos del producto:', data.data);
                    setProducto(data.data);
                    const galeria = [
                        ...(data.data.imagen ? [data.data.imagen] : []),
                        ...(data.data.imagenes_adicionales || [])
                    ];
                    setImagenes(galeria);
                    setImagenSeleccionada(galeria[0] || null);
                } else {
                    setError(data.message || 'Producto no encontrado');
                }
            } catch (err) {
                console.error('Error al cargar el producto:', err);
                setError('Error al cargar el producto');
            } finally {
                setLoading(false);
            }
        };

        fetchProducto();
    }, [id]);

    const handleAgregar = () => {
        agregarProducto({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            precio_x5: producto.precio_x5 || 0,
            precio_x10: producto.precio_x10 || 0,
            precio_x20: producto.precio_x20 || 0,
            precio_x30: producto.precio_x30 || 0,
            imagen: producto.imagen,
            talles: producto.talles, // Incluir información de talles
        });
    };

    if (loading) {
        return (
            <div className="detalle-loading">
                <div className="spinner" />
                <p>Cargando producto...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="detalle-error">
                <FaTimes size={32} />
                <h2>Error</h2>
                <p>{error}</p>
                <button onClick={() => navigate(-1)} className="btn-back">
                    <FaArrowLeft /> Volver
                </button>
            </div>
        );
    }

    return (
        <div className="detalle-wrapper">
            <button className="btn-back" onClick={() => navigate(-1)}>
                <FaArrowLeft /> Volver
            </button>

            <div className="detalle-grid">
                {/* Galería de imágenes */}
                <div className="galeria">
                    <div className="imagen-principal">
                        {imagenSeleccionada ? (
                            <img
                                src={`${API_URL}/${imagenSeleccionada}`}
                                alt={producto.nombre}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `${API_URL}/placeholder.jpg`;
                                }}
                            />
                        ) : (
                            <div className="imagen-placeholder">Sin imagen</div>
                        )}
                    </div>

                    <div className="miniaturas">
                        {imagenes.map((img, i) => (
                            <img
                                key={i}
                                src={`${API_URL}/${img}`}
                                alt={`Vista ${i + 1}`}
                                onClick={() => setImagenSeleccionada(img)}
                                className={img === imagenSeleccionada ? 'miniatura activa' : 'miniatura'}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `${API_URL}/placeholder.jpg`;
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Información del producto */}
                <div className="info">
                    <div className="info-header">
                        <div className="info-titulo">
                            <h1>{producto.nombre}</h1>
                            {/* Subtítulo: marca o categoría si existe */}
                            {producto.marca && (
                                <div className="info-sub">{producto.marca}</div>
                            )}
                            {producto.categoria_nombre && !producto.marca && (
                                <div className="info-sub">{producto.categoria_nombre}</div>
                            )}
                        </div>
                        <div className={`estado ${producto.estado === 'activo' ? 'activo' : 'inactivo'}`}>
                            {producto.estado === 'activo' ? <><FaCheck /> Disponible</> : <><FaTimes /> No disponible</>}
                        </div>
                    </div>

                    <div className="producto-precios">
                        <div className="producto-precio-ref">
                            ${Number(producto.precio).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                        </div>
                        {producto.precio_x5 > 0 && (
                            <div className="producto-precio-x5">
                                5 unidades: ${Number(producto.precio_x5).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                            </div>
                        )}
                        {producto.precio_x10 > 0 && (
                            <div className="producto-precio-x10">
                                10 unidades: ${Number(producto.precio_x10).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                            </div>
                        )}
                        {producto.precio_x20 > 0 && (
                            <div className="producto-precio-x20">
                                20 unidades: ${Number(producto.precio_x20).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                            </div>
                        )}
                        {producto.precio_x30 > 0 && (
                            <div className="producto-precio-x30">
                                30 unidades: ${Number(producto.precio_x30).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                            </div>
                        )}
                    </div>

                    {producto.talles && (
                        <div className="producto-talles">
                            <h3>Talles Disponibles</h3>
                            <p>{producto.talles}</p>
                        </div>
                    )}

                    <div className="descripcion">
                        <h3>Descripción</h3>
                        <p>{producto.descripcion}</p>
                    </div>

                    <button
                        className="btn-agregar"
                        onClick={handleAgregar}
                        disabled={producto.estado !== 'activo'}
                    >
                        <FaShoppingCart /> Agregar al carrito
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductoDetalle;
