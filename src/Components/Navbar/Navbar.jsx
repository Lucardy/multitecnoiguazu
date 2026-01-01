import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { FaUser, FaBars, FaSignOutAlt, FaShoppingCart, FaWhatsapp, FaTimes } from 'react-icons/fa';
import { MdAdminPanelSettings } from 'react-icons/md';
import BuscadorProductos from '../BuscadorProductos/BuscadorProductos';
import './Navbar.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const Navbar = ({ onlyIcons = false, onlyMenu = false, isMobileMenuOpen = false, closeMobileMenu }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showAdminMenu, setShowAdminMenu] = useState(false);
    const [showCategoriasMenu, setShowCategoriasMenu] = useState(false);
    const [categorias, setCategorias] = useState([]);
    const hideTimeout = useRef();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const adminMenuRef = useRef(null);
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

    useEffect(() => {
        const checkAuth = () => {
            const user = JSON.parse(localStorage.getItem('user'));
            setIsLoggedIn(!!user);
            setIsAdmin(user?.rol === 'admin');
        };

        checkAuth();
        window.addEventListener('storage', checkAuth);
        
        const cargarCategorias = async () => {
            try {
                const response = await fetch(`${API_URL}/endpoints/categorias/read.php`);
                const data = await response.json();
                if (data.status === 'success' && data.data) {
                    setCategorias(data.data);
                }
            } catch (error) {
                console.error('Error al cargar las categorías:', error);
            }
        };

        cargarCategorias();

        // Manejar clics fuera del menú de admin
        const handleClickOutside = (event) => {
            if (adminMenuRef.current && !adminMenuRef.current.contains(event.target)) {
                setShowAdminMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        // Detectar si es desktop o móvil
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 768);
        };
        window.addEventListener('resize', handleResize);
        
        return () => {
            window.removeEventListener('storage', checkAuth);
            document.removeEventListener('mousedown', handleClickOutside);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        setIsAdmin(false);
        setShowAdminMenu(false);
        navigate('/');
    };

    const toggleAdminMenu = (e) => {
        e.stopPropagation();
        setShowAdminMenu(!showAdminMenu);
        if (showCategoriasMenu) setShowCategoriasMenu(false);
    };

    const toggleCategoriasMenu = () => {
        setShowCategoriasMenu(!showCategoriasMenu);
        if (showAdminMenu) setShowAdminMenu(false);
    };

    // --- Categorías hover/focus handlers ---
    const handleCategoriasEnter = () => {
        clearTimeout(hideTimeout.current);
        setShowCategoriasMenu(true);
    };
    const handleCategoriasLeave = () => {
        hideTimeout.current = setTimeout(() => setShowCategoriasMenu(false), 180);
    };

    const handleNuevoProducto = () => {
        navigate('/admin/productos/nuevo');
    };

    const handleNuevaCategoria = () => {
        navigate('/admin/categorias/nueva');
    };

    const handleContacto = (e) => {
        e.preventDefault();
        if (location.pathname === '/') {
            const contactoSection = document.getElementById('contacto-section');
            if (contactoSection) {
                contactoSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            navigate('/', { state: { scrollToContacto: true } });
        }
    };

    // Render solo los íconos (login, whatsapp, admin)
    if (onlyIcons) {
        return (
            <div className="mt-navbar-login">
                <a 
                    href="https://wa.me/5493757682192" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="mt-whatsapp-button"
                >
                    <FaWhatsapp />
                </a>
                {isLoggedIn ? (
                    <>
                        {isAdmin && (
                            <div className="mt-admin-menu-container" ref={adminMenuRef}>
                                <button 
                                    className="mt-admin-button" 
                                    onClick={toggleAdminMenu}
                                    aria-expanded={showAdminMenu}
                                >
                                    <MdAdminPanelSettings />
                                </button>
                                {showAdminMenu && (
                                    <div className="mt-admin-dropdown active">
                                        <div className="mt-admin-section">
                                            <h4>Productos</h4>
                                            <Link 
                                                to="/admin/productos" 
                                                className="mt-admin-link"
                                                onClick={() => setShowAdminMenu(false)}
                                            >
                                                Lista de Productos
                                            </Link>
                                            <Link 
                                                to="/admin/productos/nuevo" 
                                                className="mt-admin-link"
                                                onClick={() => setShowAdminMenu(false)}
                                            >
                                                Nuevo Producto
                                            </Link>
                                        </div>
                                        <div className="mt-admin-section">
                                            <h4>Categorías</h4>
                                            <Link 
                                                to="/admin/categorias" 
                                                className="mt-admin-link"
                                                onClick={() => setShowAdminMenu(false)}
                                            >
                                                Lista de Categorías
                                            </Link>
                                            <Link 
                                                to="/admin/categorias/nueva" 
                                                className="mt-admin-link"
                                                onClick={() => setShowAdminMenu(false)}
                                            >
                                                Nueva Categoría
                                            </Link>
                                        </div>
                                        <button className="mt-btn-logout" onClick={handleLogout}>
                                            <FaSignOutAlt /> Cerrar Sesión
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                ) : (
                    <Link to="/login" className="mt-btn-login">
                        <FaUser />
                    </Link>
                )}
            </div>
        );
    }

    // Render solo el menú de navegación
    if (onlyMenu) {
        return (
            <nav className="mt-navbar mt-navbar-menu-bar">
                <div 
                    className={`mt-navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}
                    onClick={(e) => {
                        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
                            if (closeMobileMenu) closeMobileMenu();
                        }
                    }}
                >
                    <div
                        className="mt-categorias-menu-container"
                        {...(isDesktop ? {
                            onMouseEnter: handleCategoriasEnter,
                            onMouseLeave: handleCategoriasLeave,
                            onFocus: handleCategoriasEnter,
                            onBlur: handleCategoriasLeave,
                            tabIndex: 0
                        } : { tabIndex: 0 })}
                    >
                        <button 
                            className="mt-nav-link mt-categorias-button" 
                            aria-haspopup="true"
                            aria-expanded={showCategoriasMenu}
                            tabIndex={-1}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleCategoriasMenu();
                                if (!isDesktop && closeMobileMenu) {
                                    // En móvil, cerrar el menú principal solo si se selecciona una categoría
                                    // No cerramos aquí para permitir ver las categorías
                                }
                            }}
                        >
                            <span>CATEGORÍAS</span>
                            <FaBars style={{ fontSize: '1.1em' }} />
                        </button>
                        <div className={`mt-categorias-dropdown ${showCategoriasMenu ? 'active' : ''}`}>
                            {categorias.map(categoria => (
                                <Link 
                                    key={categoria.id} 
                                    to={`/catalogo?categoria=${categoria.id}`}
                                    className="mt-categoria-link"
                                    onClick={() => {
                                        setShowCategoriasMenu(false);
                                        if (closeMobileMenu) closeMobileMenu();
                                    }}
                                >
                                    {categoria.nombre}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <Link to="/" className="mt-nav-link" onClick={closeMobileMenu}>
                        <span>Inicio</span>
                    </Link>
                    <Link to="/catalogo" className="mt-nav-link" onClick={closeMobileMenu}>
                        <span>Catálogo</span>
                    </Link>
                    <a href="#contacto" className="mt-nav-link" onClick={(e) => {
                        handleContacto(e);
                        if (closeMobileMenu) closeMobileMenu();
                    }}>
                        <span>Contacto</span>
                    </a>
                    <Link to="/preguntas-frecuentes" className="mt-nav-link" onClick={closeMobileMenu}>
                        <span>Preguntas Frecuentes</span>
                    </Link>
                </div>
            </nav>
        );
    }

    // Render completo (por compatibilidad, pero ya no se usará así)
    return null;
};

export default Navbar; 