<?php
require_once __DIR__ . '/../../controllers/CategoriaController.php';
require_once __DIR__ . '/../../utils/Response.php';

// Verificar que sea una petición DELETE
if($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    Response::methodNotAllowed();
}

// Verificar que se proporcionó un ID
if(!isset($_GET['id'])) {
    Response::error('ID de categoría no proporcionado');
}

try {
    // Eliminar la categoría
    $controller = new CategoriaController();
    $controller->eliminar($_GET['id']);
} catch (Exception $e) {
    Response::serverError($e->getMessage());
}
?> 