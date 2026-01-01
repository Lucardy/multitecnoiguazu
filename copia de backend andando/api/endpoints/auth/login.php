<?php
require_once '../../config/cors.php';
require_once '../../controllers/AuthController.php';

// Verificar que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'status' => 'error',
        'message' => 'Método no permitido'
    ]);
    exit;
}

try {
    // Obtener y decodificar el JSON del body
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    // Validar que se hayan enviado los campos requeridos
    if (!isset($data['email']) || !isset($data['password'])) {
        echo json_encode([
            'status' => 'error',
            'message' => 'Email y password son requeridos'
        ]);
        exit;
    }

    $authController = new AuthController();
    $resultado = $authController->login($data['email'], $data['password']);
    echo json_encode($resultado);
} catch (Exception $e) {
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
} 