import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const [showAdminMenu, setShowAdminMenu] = useState(false);

    const handleLogout = async () => {
        try {
            const response = await fetch('http://localhost/multitecnoiguazu/api/endpoints/auth/logout.php', {
                method: 'POST'
            });
            const data = await response.json();
            
            if (data.status === 'success') {
                localStorage.removeItem('user');
                navigate('/login');
            }
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    };

    const toggleAdminMenu = () => {
        setShowAdminMenu(!showAdminMenu);
    };

    const handleNuevoProducto = () => {
        navigate('/admin/productos/nuevo');
    };

    const handleNuevaCategoria = () => {
        navigate('/admin/categorias/nueva');
    };

    return (
        <nav className="mt-navbar">
            <div className="mt-navbar-brand">
                <Link to="/">
                    <img src="logo.jpeg" alt="Multitecno Iguazú" className="mt-navbar-logo" />
                </Link>
            </div>
            <div className="mt-navbar-menu">
                <Link to="/" className="mt-nav-link">Inicio</Link>
                <Link to="/catalogo" className="mt-nav-link">Catálogo</Link>
                <Link to="/contacto" className="mt-nav-link">Contacto</Link>
                <Link to="/preguntas-frecuentes" className="mt-nav-link">Preguntas Frecuentes</Link>
                {user ? (
                    <div className="mt-admin-menu-container">
                        <button 
                            className="mt-nav-link mt-admin-button" 
                            onClick={toggleAdminMenu}
                        >
                            Panel Admin
                        </button>
                        <div className={`mt-admin-dropdown ${showAdminMenu ? 'active' : ''}`}>
                            <div className="mt-admin-section">
                                <h4>Productos</h4>
                                <Link to="/admin/productos" className="mt-admin-link">Lista de Productos</Link>
                                <Link to="/admin/productos/nuevo" className="mt-admin-link">Nuevo Producto</Link>
                            </div>
                            <div className="mt-admin-section">
                                <h4>Categorías</h4>
                                <Link to="/admin/categorias" className="mt-admin-link">Lista de Categorías</Link>
                                <Link to="/admin/categorias/nueva" className="mt-admin-link">Nueva Categoría</Link>
                            </div>
                            <div className="mt-admin-section">
                                <Link to="/logout" className="mt-admin-link mt-admin-link-logout" onClick={handleLogout}>
                                    Cerrar Sesión
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    <button className="mt-btn-login" onClick={() => navigate('/login')}>
                        <FaUser />
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Navbar; 