import React, { useState, useEffect } from 'react';
import './Catalogo.css';

const Catalogo = () => {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('todas');
    const [orden, setOrden] = useState('nombre');
    const [busqueda, setBusqueda] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        cargarCategorias();
        cargarProductos();
    }, []);

    const cargarCategorias = async () => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/categorias/read.php');
            const data = await response.json();
            if (data.status === 'success' && data.data) {
                setCategorias(data.data);
            } else {
                setError(data.message || 'Error al cargar las categorías');
            }
        } catch (error) {
            setError('Error al cargar las categorías');
            console.error('Error:', error);
        }
    };

    const cargarProductos = async () => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/productos/read.php');
            const data = await response.json();
            if (data.status === 'success' && data.data) {
                setProductos(data.data);
            } else {
                setError(data.message || 'Error al cargar los productos');
            }
        } catch (error) {
            setError('Error al cargar los productos');
            console.error('Error:', error);
        }
    };

    const productosFiltrados = productos
        .filter(producto => 
            (categoriaSeleccionada === 'todas' || producto.categoria_id === categoriaSeleccionada) &&
            producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
        )
        .sort((a, b) => {
            switch (orden) {
                case 'nombre':
                    return a.nombre.localeCompare(b.nombre);
                case 'precio-asc':
                    return a.precio - b.precio;
                case 'precio-desc':
                    return b.precio - a.precio;
                default:
                    return 0;
            }
        });

    if (error) return <div className="error">{error}</div>;

    return (
        <div className="catalogo">
            <div className="catalogo-filtros">
                <div className="filtro-busqueda">
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
                <div className="filtro-categorias">
                    <select 
                        value={categoriaSeleccionada}
                        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                    >
                        <option value="todas">Todas las categorías</option>
                        {categorias.map(categoria => (
                            <option key={categoria.id} value={categoria.id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="filtro-orden">
                    <select 
                        value={orden}
                        onChange={(e) => setOrden(e.target.value)}
                    >
                        <option value="nombre">Nombre</option>
                        <option value="precio-asc">Precio: Menor a Mayor</option>
                        <option value="precio-desc">Precio: Mayor a Menor</option>
                    </select>
                </div>
            </div>

            <div className="productos-grid">
                {productosFiltrados.length === 0 ? (
                    <p>No hay productos disponibles</p>
                ) : (
                    productosFiltrados.map(producto => (
                        <div key={producto.id} className="producto-card">
                            <div className="producto-imagen">
                                {producto.imagen ? (
                                    <img 
                                        src={`http://localhost/multitecnoiguazu/api/${producto.imagen}`}
                                        alt={producto.nombre}
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = '/placeholder.jpg';
                                        }}
                                    />
                                ) : (
                                    <div className="placeholder-imagen">
                                        <span>Sin imagen</span>
                                    </div>
                                )}
                            </div>
                            <div className="producto-info">
                                <h3>{producto.nombre}</h3>
                                <p className="producto-categoria">{producto.categoria_nombre}</p>
                                <p className="producto-precio">${producto.precio}</p>
                                <p className="producto-descripcion">{producto.descripcion}</p>
                                <button className="btn-consultar">Consultar</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Catalogo; 