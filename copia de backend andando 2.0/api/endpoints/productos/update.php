<?php
require_once __DIR__ . '/../../controllers/ProductoController.php';

// Verificar que sea una petición PUT
if($_SERVER['REQUEST_METHOD'] !== 'PUT') {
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

// Obtener los datos enviados
$data = json_decode(file_get_contents("php://input"));

// Actualizar el producto
$controller = new ProductoController();
$controller->actualizar($_GET['id'], $data);
?> 