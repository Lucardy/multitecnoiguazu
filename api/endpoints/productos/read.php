<?php
require_once __DIR__ . '/../../config/error_log.php';
require_once __DIR__ . '/../../controllers/ProductoController.php';

// Habilitar reporte de errores
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Log para depuración
log_error("Iniciando endpoint read.php");
log_error("Método de la petición: " . $_SERVER['REQUEST_METHOD']);

// Verificar que sea una petición GET
if($_SERVER['REQUEST_METHOD'] !== 'GET') {
    log_error("Método no permitido: " . $_SERVER['REQUEST_METHOD']);
    http_response_code(405);
    echo json_encode(["mensaje" => "Método no permitido"]);
    exit();
}

try {
    $controller = new ProductoController();
    log_error("Controlador creado exitosamente");

    // Si hay un ID en la URL, obtener un producto específico
    if(isset($_GET['id'])) {
        log_error("Obteniendo producto con ID: " . $_GET['id']);
        $controller->obtenerUno($_GET['id']);
    } 
    // Si hay un categoria_id en la URL, obtener productos por categoría
    else if(isset($_GET['categoria_id'])) {
        log_error("Obteniendo productos de categoría: " . $_GET['categoria_id']);
        $controller->obtenerPorCategoria($_GET['categoria_id']);
    }
    // Si no hay parámetros, obtener todos los productos
    else {
        log_error("Obteniendo todos los productos");
        $controller->obtenerTodos();
    }
} catch (Exception $e) {
    log_error("Error en read.php: " . $e->getMessage());
    log_error("Stack trace: " . $e->getTraceAsString());
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Error interno del servidor: " . $e->getMessage()
    ]);
    exit();
}
?> 