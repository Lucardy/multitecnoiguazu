import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DestacadosMarcas.css';
import imagen1 from '../../../../assets/1.jpg';
import imagen2 from '../../../../assets/2.webp';
import imagen3 from '../../../../assets/3.jpg';
import imagen4 from '../../../../assets/4.jpg';

const DestacadosMarcas = ({ useAlternateImages = false }) => {
    const navigate = useNavigate();
    const images = useAlternateImages ? [imagen3, imagen4] : [imagen1, imagen2];

    const handleClick = () => {
        navigate('/catalogo');
    };

    return (
        <div className="destacados-marcas">
            {images.map((imagen, idx) => (
                <div className="marca-card" key={idx} onClick={handleClick}>
                    <img src={imagen} alt={`Marca destacada ${idx + 1}`} className="marca-img" />
                </div>
            ))}
        </div>
    );
};

export default DestacadosMarcas; 