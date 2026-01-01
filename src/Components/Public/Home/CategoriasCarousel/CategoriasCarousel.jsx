import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { GiCigarette } from 'react-icons/gi';
import { FaGamepad, FaMotorcycle, FaSprayCan } from 'react-icons/fa';
import { MdKitchen } from 'react-icons/md';
import './CategoriasCarousel.css';

const categorias = [
  {
    icon: <FaSprayCan size={32} />, label: 'Perfumes', value: '14',
  },
  {
    icon: <FaGamepad size={32} />, label: 'Games', value: '16',
  },
  {
    icon: <MdKitchen size={32} />, label: 'Electrodomésticos', value: '13',
  },
  {
    icon: <FaMotorcycle size={32} />, label: 'Accesorios para moto', value: '12',
  },
  {
    icon: <GiCigarette size={32} />, label: 'Vapeadores', value: '15',
  },
];

const CategoriasCarousel = () => {
  const carouselRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (direction) => {
    if (carouselRef.current) {
      const width = carouselRef.current.offsetWidth / 2;
      carouselRef.current.scrollBy({ left: direction * width, behavior: 'smooth' });
    }
  };

  const handleClick = (categoriaValue) => {
    navigate(`/catalogo?categoria=${encodeURIComponent(categoriaValue)}`);
  };

  return (
    <div className="categorias-carousel-container">
      <button className="carousel-arrow" onClick={() => scroll(-1)}>&lt;</button>
      <div className="categorias-carousel" ref={carouselRef}>
        {categorias.map((cat, idx) => (
          <div className="categoria-icon" key={idx} onClick={() => handleClick(cat.value)} title={cat.label}>
            {cat.icon}
          </div>
        ))}
      </div>
      <button className="carousel-arrow" onClick={() => scroll(1)}>&gt;</button>
    </div>
  );
};

export default CategoriasCarousel; 