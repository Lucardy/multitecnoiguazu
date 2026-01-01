<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Access-Control-Allow-Headers, Content-Type, Access-Control-Allow-Methods, Authorization, X-Requested-With');

require_once __DIR__ . '/../../controllers/AuthController.php';
require_once __DIR__ . '/../../utils/Response.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo Response::methodNotAllowed();
    exit();
}

try {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['nombre']) || !isset($data['apellido']) || 
        !isset($data['email']) || !isset($data['password']) || 
        !isset($data['rol_id'])) {
        echo Response::error('Todos los campos son requeridos');
        exit();
    }

    $authController = new AuthController();
    $result = $authController->registro($data);
    
    echo $result;

} catch (Exception $e) {
    echo Response::serverError('Error en el servidor');
} 