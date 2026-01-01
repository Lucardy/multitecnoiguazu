import React, { useState, useEffect } from 'react';
import Logo from '../Logo/Logo';
import BuscadorProductos from '../BuscadorProductos/BuscadorProductos';
import Navbar from '../Navbar/Navbar';
import { FaBars, FaTimes, FaShoppingCart, FaUser } from 'react-icons/fa';
import { MdAdminPanelSettings } from 'react-icons/md';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCarrito } from '../Carrito/CarritoContext';
import './Header.css';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { carrito } = useCarrito();
    const cantidad = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const [showAdminMenu, setShowAdminMenu] = useState(false);
    const adminMenuRef = React.useRef(null);

    useEffect(() => {
        // No actualizar el estado de login si estamos en /login
        if (location.pathname === '/login') return;
        const userStr = localStorage.getItem('user');
        let user = null;
        try {
            user = JSON.parse(userStr);
        } catch (e) {
            user = null;
        }
        // Considerar logueado solo si tiene email y rol
        const isValidUser = user && typeof user === 'object' && user.email && user.rol;
        setIsLoggedIn(!!isValidUser);
        setIsAdmin(isValidUser && user.rol === 'admin');
    }, [location.pathname]);

    // Cerrar el menú si se hace clic fuera
    useEffect(() => {
        function handleClickOutside(event) {
            if (adminMenuRef.current && !adminMenuRef.current.contains(event.target)) {
                setShowAdminMenu(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleToggleMenu = () => {
        setIsMobileMenuOpen((prev) => !prev);
    };
    const handleCloseMenu = () => {
        setIsMobileMenuOpen(false);
    };
    const handleLogout = () => {
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        setIsAdmin(false);
        navigate('/');
    };

    return (
        <header className="mt-header">
            <div className="mt-header-top">
                <div className="mt-header-content">
                    <button
                        className="mt-mobile-menu-button"
                        onClick={handleToggleMenu}
                        aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={isMobileMenuOpen}
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                    <div className="mt-header-logo">
                        <Logo />
                    </div>
                    <div className="mt-header-buscador">
                        <BuscadorProductos className="mt-buscador" placeholder="¿Qué estás buscando?" />
                    </div>
                    <div className="mt-header-icons">
                        {/* Ícono de carrito */}
                        <Link to="/carrito" className="mt-header-cart-link">
                            <FaShoppingCart />
                            {cantidad > 0 && <span className="mt-header-cart-badge">{cantidad}</span>}
                        </Link>
                        {/* Ícono de WhatsApp */}
                        <a href="https://wa.me/5493757682192" target="_blank" rel="noopener noreferrer" className="mt-whatsapp-button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24"><path fill="#25D366" d="M12.004 2.003a9.94 9.94 0 0 0-8.44 15.5l-1.1 4.02a1 1 0 0 0 1.22 1.22l4.02-1.1a9.94 9.94 0 1 0 4.3-19.64Zm0 18.01a8.01 8.01 0 0 1-4.09-1.13l-.29-.17-2.38.65.65-2.38-.17-.29A8.01 8.01 0 1 1 12.004 20.01Zm4.36-5.44c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.12-.12.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32 1.01 2.48.15.16 1.7 2.6 4.13 3.54.58.2 1.03.32 1.38.41.58.14 1.1.12 1.52.07.46-.06 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>
                        </a>
                        {/* Ícono de login o admin */}
                        {isLoggedIn ? (
                            isAdmin ? (
                                <div className="mt-admin-menu-container" ref={adminMenuRef}>
                                    <button className="mt-admin-button" onClick={() => setShowAdminMenu((v) => !v)} title="Panel de administración">
                                        <MdAdminPanelSettings />
                                    </button>
                                    {showAdminMenu && (
                                        <div className="mt-admin-dropdown active">
                                            <div className="mt-admin-section">
                                                <h4>Productos</h4>
                                                <Link to="/admin/productos" className="mt-admin-link" onClick={() => setShowAdminMenu(false)}>
                                                    Lista de Productos
                                                </Link>
                                                <Link to="/admin/productos/nuevo" className="mt-admin-link" onClick={() => setShowAdminMenu(false)}>
                                                    Nuevo Producto
                                                </Link>
                                            </div>
                                            <div className="mt-admin-section">
                                                <h4>Categorías</h4>
                                                <Link to="/admin/categorias" className="mt-admin-link" onClick={() => setShowAdminMenu(false)}>
                                                    Lista de Categorías
                                                </Link>
                                                <Link to="/admin/categorias/nueva" className="mt-admin-link" onClick={() => setShowAdminMenu(false)}>
                                                    Nueva Categoría
                                                </Link>
                                            </div>
                                            <button className="mt-btn-logout" onClick={handleLogout}>
                                                Cerrar Sesión
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : null
                        ) : (
                            <Link to="/login" className="mt-btn-login">
                                <FaUser />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
            <div className="mt-header-nav">
                <Navbar onlyMenu isMobileMenuOpen={isMobileMenuOpen} closeMobileMenu={handleCloseMenu} />
            </div>
        </header>
    );
};

export default Header; 