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

    // Validar que los precios sean números positivos si están presentes
    if (isset($data->precio_x5) && $data->precio_x5 !== '' && (!is_numeric($data->precio_x5) || $data->precio_x5 < 0)) {
        Response::error('El precio por 5 unidades debe ser un número positivo');
    }

    if (isset($data->precio_x10) && $data->precio_x10 !== '' && (!is_numeric($data->precio_x10) || $data->precio_x10 < 0)) {
        Response::error('El precio por 10 unidades debe ser un número positivo');
    }

    // Validar formato de talles si está presente
    if (isset($data->talles) && $data->talles !== '') {
        // Validar que los talles sean una cadena válida
        if (!is_string($data->talles)) {
            Response::error('El campo talles debe ser una cadena de texto');
        }
    }

    // Crear el producto
    $controller = new ProductoController();
    $controller->crear($data);
} catch (Exception $e) {
    Response::serverError($e->getMessage());
}
?> 