<?php
require_once __DIR__ . '/../../controllers/ProductoController.php';

// Verificar que sea una petición DELETE
if($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(["mensaje" => "Método no permitido"]);
    exit();
}

// Obtener el ID de la URL
if(!isset($_GET['id'])) {
    http_response_code(400);
    echo json_encode(["mensaje" => "ID no proporcionado"]);
    exit();
}

// Eliminar el producto
$controller = new ProductoController();
$controller->eliminar($_GET['id']);
?> 