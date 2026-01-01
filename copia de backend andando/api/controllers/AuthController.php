<?php
require_once __DIR__ . '/../models/Usuario.php';

class AuthController {
    private $usuario;

    public function __construct() {
        $this->usuario = new Usuario();
    }

    public function login($email, $password) {
        try {
            // Log para depuración
            error_log("Intentando login con email: " . $email);
            
            $usuario = $this->usuario->login($email, $password);
            
            // Log para depuración
            error_log("Resultado del login: " . ($usuario ? "éxito" : "fallido"));
            if ($usuario) {
                error_log("Datos del usuario: " . json_encode($usuario));
            }
            
            if (!$usuario) {
                return [
                    'status' => 'error',
                    'message' => 'Credenciales inválidas'
                ];
            }

            // Iniciar sesión
            session_start();
            $_SESSION['usuario'] = $usuario;

            return [
                'status' => 'success',
                'message' => 'Login exitoso',
                'data' => $usuario
            ];

        } catch (Exception $e) {
            // Log del error
            error_log("Error en login: " . $e->getMessage());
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
            return [
                'status' => 'error',
                'message' => 'Error en el servidor'
            ];
        }
    }

    public function logout() {
        session_start();
        session_destroy();
        return [
            'status' => 'success',
            'message' => 'Sesión cerrada exitosamente'
        ];
    }

    public function verificarSesion() {
        session_start();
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
    }
} 