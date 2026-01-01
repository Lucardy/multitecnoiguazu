<?php
require_once __DIR__ . '/../../controllers/ProductoController.php';

// Verificar que sea una petición GET
if($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(["mensaje" => "Método no permitido"]);
    exit();
}

$controller = new ProductoController();

// Si hay un ID en la URL, obtener un producto específico
if(isset($_GET['id'])) {
    $controller->obtenerUno($_GET['id']);
} 
// Si hay un categoria_id en la URL, obtener productos por categoría
else if(isset($_GET['categoria_id'])) {
    $controller->obtenerPorCategoria($_GET['categoria_id']);
}
// Si no hay parámetros, obtener todos los productos
else {
    $controller->obtenerTodos();
}
?> 