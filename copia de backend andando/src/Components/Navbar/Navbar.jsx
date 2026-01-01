import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ activeTab, setActiveTab }) => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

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

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <h1>Multitecno Iguazú</h1>
            </div>
            {user && (
                <div className="navbar-menu">
                    <button 
                        className={activeTab === 'productos' ? 'active' : ''} 
                        onClick={() => {
                            setActiveTab('productos');
                            navigate('/');
                        }}
                    >
                        Productos
                    </button>
                    <button 
                        className={activeTab === 'categorias' ? 'active' : ''} 
                        onClick={() => {
                            setActiveTab('categorias');
                            navigate('/');
                        }}
                    >
                        Categorías
                    </button>
                    <button onClick={() => navigate('/productos/nuevo')}>Nuevo Producto</button>
                    <button onClick={handleLogout}>Cerrar Sesión</button>
                </div>
            )}
        </nav>
    );
};

export default Navbar; 