import React from 'react';
import './FiltrosCatalogo.css';

const FiltrosCatalogo = ({
    busqueda, setBusqueda,
    categoriaSeleccionada, setCategoriaSeleccionada,
    categorias,
    orden, setOrden
}) => {
    return (
        <aside className="catalogo-filtros">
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
                    <option value="nombre">Precio</option>
                    <option value="precio-asc">Precio: Menor a Mayor</option>
                    <option value="precio-desc">Precio: Mayor a Menor</option>
                </select>
            </div>
        </aside>
    );
};

export default FiltrosCatalogo; 