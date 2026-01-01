import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/multitecnoiguazu/api';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Verificar si ya está autenticado
    useEffect(() => {
        const userStr = localStorage.getItem('user');
        let user = null;
        try {
            user = JSON.parse(userStr);
        } catch (e) {
            user = null;
        }
        // Solo redirigir si el usuario es válido
        if (user && typeof user === 'object' && user.email && user.rol) {
            navigate('/admin');
        }
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/endpoints/auth/login.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData),
                credentials: 'include'
            });

            const text = await response.text();

            if (!text.trim()) {
                throw new Error('La respuesta del servidor está vacía');
            }

            let data;
            try {
                data = JSON.parse(text);
            } catch (parseError) {
                console.error('Error al parsear respuesta:', parseError);
                throw new Error('Error al procesar la respuesta del servidor');
            }

            if (data.status === 'success') {
                // Guardar datos del usuario en localStorage, agregando 'rol' igual a 'rol_nombre'
                const user = { ...data.data, rol: data.data.rol_nombre };
                localStorage.setItem('user', JSON.stringify(user));
                // Redirigir a la sección de administración
                navigate('/admin');
            } else {
                setError(data.message || 'Error al iniciar sesión');
            }
        } catch (err) {
            console.error('Error en la petición:', err);
            setError(err.message || 'Error de conexión. Por favor, intente nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Iniciar Sesión</h2>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="Ingrese su email"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Contraseña:</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="Ingrese su contraseña"
                        />
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login; 