<?php
// Archivo base para el endpoint de creación de productos

require_once __DIR__ . '/../../controllers/ProductoController.php';
require_once __DIR__ . '/../../utils/Response.php';

// Verificar que sea una petición POST
if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::methodNotAllowed();
}

try {
    // Obtener los datos enviados
    $data = json_decode(file_get_contents("php://input"));
    
    if (!$data) {
        Response::error('Datos JSON inválidos');
    }

    // Validar datos requeridos
    if (empty($data->nombre) || empty($data->categoria_id) || !isset($data->precio)) {
        Response::error('Faltan datos requeridos');
    }

    // Crear el producto
    $controller = new ProductoController();
    $controller->crear($data);
} catch (Exception $e) {
    Response::serverError($e->getMessage());
}
?> 