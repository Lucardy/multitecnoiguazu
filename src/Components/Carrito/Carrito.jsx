import React from 'react';
import './Carrito.css';
import { useCarrito } from './CarritoContext';
import { FaTrash, FaShoppingCart, FaTimes, FaPlus, FaMinus } from 'react-icons/fa';
import FormularioPedido from './FormularioPedido';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const Carrito = () => {
    const { carrito, quitarProducto, actualizarTalle, actualizarCantidad, total, vaciarCarrito, calcularSubtotal, obtenerDetallePrecio } = useCarrito();

    const renderTalleSelector = (producto) => {
        if (!producto.talles || !producto.talles.trim()) {
            return null;
        }

        const tallesArray = producto.talles.split(',').map(t => t.trim());
        
        return (
            <div className="carrito-item-talle">
                <label>Talle:</label>
                <select 
                    value={producto.talleSeleccionado || ''} 
                    onChange={(e) => actualizarTalle(producto.id, e.target.value)}
                >
                    {tallesArray.map((talle) => (
                        <option key={talle} value={talle}>
                            {talle}
                        </option>
                    ))}
                </select>
            </div>
        );
    };

    return (
        <div className="carrito-container">
            <h2>
                <FaShoppingCart style={{ marginRight: '10px' }} />
                Carrito de compras
            </h2>
            {carrito.length === 0 ? (
                <div className="carrito-vacio">
                    <FaShoppingCart size={40} style={{ marginBottom: '1rem', color: '#bdc3c7' }} />
                    <p>Tu carrito está vacío</p>
                </div>
            ) : (
                <div className="carrito-content">
                    <div className="carrito-items">
                        <ul className="carrito-lista">
                            {carrito.map((prod) => (
                                <li key={prod.id} className="carrito-item">
                                    <div className="carrito-item-imagen">
                                        {prod.imagen ? (
                                            <img 
                                                src={`${API_URL}/${prod.imagen}`}
                                                alt={prod.nombre}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = `${API_URL}/placeholder.jpg`;
                                                }}
                                            />
                                        ) : (
                                            <div className="carrito-item-placeholder">
                                                <span>Sin imagen</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="carrito-item-info">
                                        <span className="carrito-item-nombre">{prod.nombre}</span>
                                        
                                        {(() => {
                                            const detalle = obtenerDetallePrecio(prod);
                                            const tieneAgrupacion = detalle.productosEnGrupo > 1;
                                            
                                            return (
                                                <>
                                                    {tieneAgrupacion && (
                                                        <div style={{ 
                                                            fontSize: '0.85em', 
                                                            color: '#3498db', 
                                                            marginBottom: '8px',
                                                            padding: '4px 8px',
                                                            backgroundColor: '#e8f4f8',
                                                            borderRadius: '4px',
                                                            display: 'inline-block'
                                                        }}>
                                                            ⚡ Agrupado con otros productos similares (Total: {detalle.cantidadTotal} unidades)
                                                        </div>
                                                    )}
                                                </>
                                            );
                                        })()}
                                        
                                        {/* Selector de talles */}
                                        {renderTalleSelector(prod)}
                                        
                                        {/* Controles de cantidad */}
                                        <div className="carrito-item-cantidad-controls">
                                            <label>Cantidad:</label>
                                            <div className="cantidad-controls">
                                                <button 
                                                    onClick={() => actualizarCantidad(prod.id, prod.cantidad - 1)}
                                                    className="cantidad-btn"
                                                >
                                                    <FaMinus />
                                                </button>
                                                <span className="cantidad-valor">{prod.cantidad}</span>
                                                <button 
                                                    onClick={() => actualizarCantidad(prod.id, prod.cantidad + 1)}
                                                    className="cantidad-btn"
                                                >
                                                    <FaPlus />
                                                </button>
                                            </div>
                                        </div>
                                        
                                        {(() => {
                                            const detalle = obtenerDetallePrecio(prod);
                                            const subtotal = calcularSubtotal(prod);
                                            const precioNormal = Number(prod.precio) || 0;
                                            
                                            return (
                                                <>
                                                    <div className="carrito-item-precio">
                                                        {detalle.tieneDescuento ? (
                                                            <div style={{ marginBottom: '8px' }}>
                                                                <div style={{ fontSize: '0.9em', color: '#666', marginBottom: '4px' }}>
                                                                    {detalle.productosEnGrupo > 1 ? (
                                                                        <>Desglose (sobre {detalle.cantidadTotal} unidades totales):</>
                                                                    ) : (
                                                                        <>Desglose:</>
                                                                    )}
                                                                </div>
                                                                {detalle.packs.map((pack, index) => (
                                                                    <div key={index} style={{ fontSize: '0.85em', color: '#27ae60', marginLeft: '12px', marginBottom: '2px' }}>
                                                                        {pack.cantidadPacks} pack{pack.cantidadPacks > 1 ? 's' : ''} de {pack.cantidad} unidades: ${(pack.cantidadPacks * pack.precio).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                                                                    </div>
                                                                ))}
                                                                {detalle.unidadesSueltas > 0 && (
                                                                    <div style={{ fontSize: '0.85em', color: '#666', marginLeft: '12px' }}>
                                                                        {detalle.unidadesSueltas} unidad{detalle.unidadesSueltas > 1 ? 'es' : ''} suelta{detalle.unidadesSueltas > 1 ? 's' : ''}: ${(detalle.unidadesSueltas * precioNormal).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ) : (
                                                            <div style={{ fontSize: '0.9em', color: '#666' }}>
                                                                Precio unitario: ${precioNormal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <span className="carrito-item-subtotal" style={{ fontWeight: 'bold', fontSize: '1.05em' }}>
                                                        Subtotal: ${subtotal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </>
                                            );
                                        })()}
                                    </div>
                                    <button onClick={() => quitarProducto(prod.id)} className="carrito-item-eliminar">
                                        <FaTrash /> Eliminar
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="carrito-total">
                            <strong>Total: ${total.toLocaleString('es-AR')}</strong>
                        </div>
                        <button className="carrito-vaciar" onClick={vaciarCarrito}>
                            <FaTimes style={{ marginRight: '8px' }} />
                            Vaciar carrito
                        </button>
                    </div>
                    <div className="carrito-formulario">
                        <FormularioPedido carrito={carrito} total={total} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Carrito; 