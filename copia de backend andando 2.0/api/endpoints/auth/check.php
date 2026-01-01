<?php
require_once '../../config/cors.php';
require_once '../../controllers/AuthController.php';

// Verificar que sea una petición GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    echo json_encode([
        'status' => 'error',
        'message' => 'Método no permitido'
    ]);
    exit;
}

try {
    $authController = new AuthController();
    $resultado = $authController->verificarSesion();
    echo json_encode($resultado);
} catch (Exception $e) {
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
} 