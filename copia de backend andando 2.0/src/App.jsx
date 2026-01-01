import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Login from './Components/Auth/Login';
import ListaProductos from './Components/Admin/Productos/ListaProductos';
import FormProducto from './Components/Admin/Productos/FormProducto';
import ListaCategorias from './Components/Admin/Categorias/ListaCategorias';
import FormCategoria from './Components/Admin/Categorias/FormCategoria';
import Catalogo from './Components/Public/Productos/Catalogo';
import Home from './Components/Public/Home/Home';
import PreguntasFrecuentes from './Components/Public/Home/PreguntasFrecuentes/PreguntasFrecuentes';
import WhatsAppButton from './Components/WhatsAppButton/WhatsAppButton';
import './App.css';

const App = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [isAuthenticated, setIsAuthenticated] = useState(!!user);
    const [activeTab, setActiveTab] = useState('home');

    const ProtectedRoute = ({ children }) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
            return <Navigate to="/login" replace />;
        }
        return children;
    };

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <div className="app">
                <Navbar 
                    isAuthenticated={isAuthenticated} 
                    onLogout={handleLogout}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />
                <div className="container">
                    <div className="content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/catalogo" element={<Catalogo />} />
                            <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
                            <Route path="/login" element={<Login onLogin={handleLogin} />} />
                            <Route 
                                path="/admin/productos" 
                                element={
                                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                                        <ListaProductos />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/admin/productos/nuevo" 
                                element={
                                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                                        <FormProducto />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/admin/productos/editar/:id" 
                                element={
                                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                                        <FormProducto />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/admin/categorias" 
                                element={
                                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                                        <ListaCategorias />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/admin/categorias/nueva" 
                                element={
                                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                                        <FormCategoria />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/admin/categorias/editar/:id" 
                                element={
                                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                                        <FormCategoria />
                                    </ProtectedRoute>
                                } 
                            />
                        </Routes>
                    </div>
                </div>
                <WhatsAppButton />
            </div>
        </Router>
    );
};

export default App;
