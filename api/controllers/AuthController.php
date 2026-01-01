<?php
require_once __DIR__ . '/../models/Usuario.php';
require_once __DIR__ . '/../config/error_log.php';

class AuthController {
    private $usuario;

    public function __construct() {
        try {
            $this->usuario = new Usuario();
        } catch (Exception $e) {
            log_error("Error al crear instancia de Usuario: " . $e->getMessage());
            throw new Exception("Error al inicializar el controlador de autenticación");
        }
    }

    public function login($email, $password) {
        try {
            // Log para depuración
            log_error("Intentando login con email: " . $email);
            
            if (empty($email) || empty($password)) {
                log_error("Email o password vacíos");
                return [
                    'status' => 'error',
                    'message' => 'Email y password son requeridos'
                ];
            }

            $usuario = $this->usuario->login($email, $password);
            
            // Log para depuración
            log_error("Resultado del login: " . ($usuario ? "éxito" : "fallido"));
            if ($usuario) {
                log_error("Datos del usuario: " . json_encode($usuario));
            }
            
            if (!$usuario) {
                return [
                    'status' => 'error',
                    'message' => 'Credenciales inválidas'
                ];
            }

            // Iniciar sesión
            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }
            $_SESSION['usuario'] = $usuario;

            return [
                'status' => 'success',
                'message' => 'Login exitoso',
                'data' => $usuario
            ];

        } catch (Exception $e) {
            // Log del error
            log_error("Error en login: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            return [
                'status' => 'error',
                'message' => 'Error en el servidor: ' . $e->getMessage()
            ];
        }
    }

    public function registro($datos) {
        try {
            // Validar datos requeridos
            $camposRequeridos = ['nombre', 'apellido', 'email', 'password', 'rol_id'];
            foreach ($camposRequeridos as $campo) {
                if (!isset($datos[$campo]) || empty($datos[$campo])) {
                    return [
                        'status' => 'error',
                        'message' => "El campo {$campo} es requerido"
                    ];
                }
            }

            // Crear usuario
            $id = $this->usuario->crear($datos);
            if (!$id) {
                return [
                    'status' => 'error',
                    'message' => 'Error al crear el usuario'
                ];
            }

            return [
                'status' => 'success',
                'message' => 'Usuario registrado exitosamente',
                'data' => ['id' => $id]
            ];

        } catch (Exception $e) {
            log_error("Error en registro: " . $e->getMessage());
            return [
                'status' => 'error',
                'message' => 'Error en el servidor: ' . $e->getMessage()
            ];
        }
    }

    public function logout() {
        try {
            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }
            session_destroy();
            return [
                'status' => 'success',
                'message' => 'Sesión cerrada exitosamente'
            ];
        } catch (Exception $e) {
            log_error("Error en logout: " . $e->getMessage());
            return [
                'status' => 'error',
                'message' => 'Error al cerrar sesión'
            ];
        }
    }

    public function verificarSesion() {
        try {
            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }
            if (isset($_SESSION['usuario'])) {
                return [
                    'status' => 'success',
                    'message' => 'Sesión activa',
                    'data' => $_SESSION['usuario']
                ];
            }
            return [
                'status' => 'error',
                'message' => 'No hay sesión activa'
            ];
        } catch (Exception $e) {
            log_error("Error en verificarSesion: " . $e->getMessage());
            return [
                'status' => 'error',
                'message' => 'Error al verificar sesión'
            ];
        }
    }
} 