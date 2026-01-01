import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import ListaProductos from './Components/Productos/ListaProductos';
import ListaCategorias from './Components/Categorias/ListaCategorias';
import FormProducto from './Components/Productos/FormProducto';
import Login from './Components/Auth/Login';
import './App.css';

// Componente para rutas protegidas
const ProtectedRoute = ({ children }) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        return <Navigate to="/login" />;
    }
    return children;
};

function App() {
    const [activeTab, setActiveTab] = useState('productos');

    return (
        <Router>
            <div className="app">
                <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="container">
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route path="/" element={
                            <ProtectedRoute>
                                <div className="content">
                                    <div className="tabs">
                                        <button 
                                            className={activeTab === 'productos' ? 'active' : ''} 
                                            onClick={() => setActiveTab('productos')}
                                        >
                                            Productos
                                        </button>
                                        <button 
                                            className={activeTab === 'categorias' ? 'active' : ''} 
                                            onClick={() => setActiveTab('categorias')}
                                        >
                                            Categorías
                                        </button>
                                    </div>
                                    <div className="tab-content">
                                        {activeTab === 'productos' ? (
                                            <ListaProductos />
                                        ) : (
                                            <ListaCategorias />
                                        )}
                                    </div>
                                </div>
                            </ProtectedRoute>
                        } />
                        <Route path="/productos/nuevo" element={
                            <ProtectedRoute>
                                <FormProducto />
                            </ProtectedRoute>
                        } />
                        <Route path="/productos/editar/:id" element={
                            <ProtectedRoute>
                                <FormProducto />
                            </ProtectedRoute>
                        } />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;
