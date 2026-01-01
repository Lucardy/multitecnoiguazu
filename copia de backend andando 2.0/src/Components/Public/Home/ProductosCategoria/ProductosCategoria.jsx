import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductosCategoria.css';

const ProductosCategoria = ({ categoriaNombre = 'Cascos' }) => {
  const [productos, setProductos] = useState([]);
  const [categoriaId, setCategoriaId] = useState(null);
  const [nombreCategoria, setNombreCategoria] = useState(categoriaNombre);
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost/multitecnoiguazu/api/endpoints/categorias/read.php')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          const cat = data.data.find(c => c.nombre.toLowerCase() === categoriaNombre.toLowerCase());
          if (cat) {
            setCategoriaId(cat.id);
            setNombreCategoria(cat.nombre);
          }
        }
      });
  }, [categoriaNombre]);

  useEffect(() => {
    if (!categoriaId) return;
    fetch('http://localhost/multitecnoiguazu/api/endpoints/productos/read.php?categoria_id=' + categoriaId)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setProductos(data.data.slice(0, 8));
        }
      });
  }, [categoriaId]);

  const scroll = (dir) => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.offsetWidth * 0.8;
      carouselRef.current.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' });
    }
  };

  const handleComprar = () => {
    navigate('/catalogo');
  };

  return (
    <section className="pcat-section">
      <div className="pcat-header">
        <h2 className="pcat-titulo">{nombreCategoria.toUpperCase()}</h2>
        <div className="pcat-controls">
          <button className="pcat-arrow" onClick={() => scroll(-1)} aria-label="Anterior">
            <span>&lt;</span>
          </button>
          <button className="pcat-arrow" onClick={() => scroll(1)} aria-label="Siguiente">
            <span>&gt;</span>
          </button>
        </div>
      </div>
      
      <div className="pcat-carousel-container">
        <div className="pcat-carousel" ref={carouselRef}>
          {productos.map((prod) => (
            <div className="pcat-card" key={prod.id}>
              <div className="pcat-img">
                <img 
                  src={`http://localhost/multitecnoiguazu/api/${prod.imagen}`} 
                  alt={prod.nombre} 
                  onError={e => e.target.src='/placeholder.jpg'} 
                />
              </div>
              <div className="pcat-info">
                <div className="pcat-nombre" title={prod.nombre}>{prod.nombre}</div>
                <div className="pcat-precio">${prod.precio.toLocaleString('es-AR')}</div>
                <button className="pcat-comprar" onClick={handleComprar}>COMPRAR 🛒</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductosCategoria; 