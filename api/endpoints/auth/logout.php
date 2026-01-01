<?php
require_once '../../config/cors.php';
require_once '../../controllers/AuthController.php';
require_once '../../utils/Response.php';
require_once '../../config/error_log.php';

// Habilitar reporte de errores
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Log para depuración
log_error("Iniciando endpoint logout.php");
log_error("Método de la petición: " . $_SERVER['REQUEST_METHOD']);

// Verificar que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    log_error("Método no permitido: " . $_SERVER['REQUEST_METHOD']);
    Response::error('Método no permitido', 405);
    exit;
}

try {
    log_error("Creando instancia de AuthController");
    $authController = new AuthController();
    log_error("Llamando a método logout");
    $resultado = $authController->logout();
    log_error("Logout exitoso");
    Response::success($resultado, 'Sesión cerrada exitosamente');
} catch (Exception $e) {
    log_error("Error en logout: " . $e->getMessage());
    log_error("Stack trace: " . $e->getTraceAsString());
    Response::serverError('Error al cerrar sesión: ' . $e->getMessage());
} 