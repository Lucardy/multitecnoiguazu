import React from 'react';
import './TarjetaProducto.css';
import { Link } from 'react-router-dom';
import { useCarrito } from '../../Carrito/CarritoContext';
import { FaShoppingCart } from 'react-icons/fa';

const TarjetaProducto = ({ producto, apiUrl }) => {
    const { agregarProducto } = useCarrito();
    const agotado = producto.estado && producto.estado !== 'activo';

    const precio = Number(producto.precio);
    const precioX5 = Number(producto.precio_x5);
    const precioX10 = Number(producto.precio_x10);
    const precioX20 = Number(producto.precio_x20);
    const precioX30 = Number(producto.precio_x30);

    const handleAgregar = (e) => {
        e.preventDefault(); // Evita navegar al detalle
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

    return (
        <Link to={`/productos/${producto.id}`} className="tarjeta-mtiguazu-card-link">
            <div className={`tarjeta-mtiguazu-card${agotado ? ' tarjeta-mtiguazu-agotado' : ''}`}> 
                <div className="tarjeta-mtiguazu-imagen">
                    {agotado && <span className="tarjeta-mtiguazu-badge-agotado">Agotado</span>}
                    {producto.imagen ? (
                        <img 
                            src={`${apiUrl}/${producto.imagen}`}
                            alt={producto.nombre}
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = `${apiUrl}/placeholder.jpg`;
                            }}
                        />
                    ) : (
                        <div className="tarjeta-mtiguazu-placeholder-imagen">
                            <span>Sin imagen</span>
                        </div>
                    )}
                </div>
                <div className="tarjeta-mtiguazu-info">
                    <h3>{producto.nombre?.toUpperCase()}</h3>
                    <div className="tarjeta-mtiguazu-precios">
                        <div className="tarjeta-mtiguazu-precio-ref">${precio.toLocaleString('es-AR', {minimumFractionDigits: 2})}</div>
                        {precioX5 > 0 && (
                            <div className="tarjeta-mtiguazu-precio-x5">
                                5 unidades: ${precioX5.toLocaleString('es-AR', {minimumFractionDigits: 2})}
                            </div>
                        )}
                        {precioX10 > 0 && (
                            <div className="tarjeta-mtiguazu-precio-x10">
                                10 unidades: ${precioX10.toLocaleString('es-AR', {minimumFractionDigits: 2})}
                            </div>
                        )}
                        {precioX20 > 0 && (
                            <div className="tarjeta-mtiguazu-precio-x20">
                                20 unidades: ${precioX20.toLocaleString('es-AR', {minimumFractionDigits: 2})}
                            </div>
                        )}
                        {precioX30 > 0 && (
                            <div className="tarjeta-mtiguazu-precio-x30">
                                30 unidades: ${precioX30.toLocaleString('es-AR', {minimumFractionDigits: 2})}
                            </div>
                        )}
                    </div>
                    {producto.talles && (
                        <div className="tarjeta-mtiguazu-talles">
                            Talles: {producto.talles}
                        </div>
                    )}
                    <div className="tarjeta-mtiguazu-descripcion">{producto.descripcion}</div>
                    <button className="tarjeta-mtiguazu-btn-comprar" onClick={handleAgregar} disabled={agotado}>
                        COMPRAR <FaShoppingCart style={{marginLeft: 8, fontSize: '1.1em'}} />
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default TarjetaProducto; 