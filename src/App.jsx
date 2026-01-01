import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import Header from './Components/Header/Header';
import Login from './Components/Auth/Login';
import ListaProductos from './Components/Admin/Productos/ListaProductos';
import FormProducto from './Components/Admin/Productos/FormProducto';
import ListaCategorias from './Components/Admin/Categorias/ListaCategorias';
import FormCategoria from './Components/Admin/Categorias/FormCategoria';
import Catalogo from './Components/Public/Productos/Catalogo';
import ProductoDetalle from './Components/Public/Productos/ProductoDetalle';
import Home from './Components/Public/Home/Home';
import PreguntasFrecuentes from './Components/Public/Home/PreguntasFrecuentes/PreguntasFrecuentes';
import WhatsAppButton from './Components/WhatsAppButton/WhatsAppButton';
import { CarritoProvider } from './Components/Carrito/CarritoContext';
import { NotificationProvider } from './Components/Notification/NotificationContext';
import Carrito from './Components/Carrito/Carrito';
import './App.css';

// Componente para proteger rutas de administración
const ProtectedRoute = ({ children }) => {
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem('user'));
    if ((!user || user.rol !== 'admin') && location.pathname !== '/login') {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const App = () => {
    return (
        <CarritoProvider>
            <NotificationProvider>
            <Router>
                <div className="app">
                    <Header />
                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/catalogo" element={<Catalogo />} />
                            <Route path="/productos/:id" element={<ProductoDetalle />} />
                            <Route path="/carrito" element={<Carrito />} />
                            <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
                            {/* Rutas protegidas de administración */}
                            <Route path="/admin" element={
                                <ProtectedRoute>
                                    <Navigate to="/admin/productos" replace />
                                </ProtectedRoute>
                            } />
                            <Route path="/admin/productos" element={
                                <ProtectedRoute>
                                    <ListaProductos />
                                </ProtectedRoute>
                            } />
                            <Route path="/admin/productos/nuevo" element={
                                <ProtectedRoute>
                                    <FormProducto />
                                </ProtectedRoute>
                            } />
                            <Route path="/admin/productos/editar/:id" element={
                                <ProtectedRoute>
                                    <FormProducto />
                                </ProtectedRoute>
                            } />
                            <Route path="/admin/categorias" element={
                                <ProtectedRoute>
                                    <ListaCategorias />
                                </ProtectedRoute>
                            } />
                            <Route path="/admin/categorias/nueva" element={
                                <ProtectedRoute>
                                    <FormCategoria />
                                </ProtectedRoute>
                            } />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                    <WhatsAppButton />
                </div>
            </Router>
            </NotificationProvider>
        </CarritoProvider>
    );
};

export default App;
