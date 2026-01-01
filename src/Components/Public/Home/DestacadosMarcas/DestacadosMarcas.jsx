import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DestacadosMarcas.css';

const DestacadosMarcas = ({ images, categoriasIds = [] }) => {
    const navigate = useNavigate();

    const handleClick = (categoriaId) => {
        if (categoriaId) {
            navigate(`/catalogo?categoria=${encodeURIComponent(categoriaId)}`);
        } else {
            navigate('/catalogo');
        }
    };

    return (
        <div className="destacados-marcas">
            {images.map((imagen, idx) => (
                <div className="marca-card" key={idx} onClick={() => handleClick(categoriasIds[idx])}>
                    <img src={imagen} alt={`Marca destacada ${idx + 1}`} className="marca-img" />
                </div>
            ))}
        </div>
    );
};

export default DestacadosMarcas; 