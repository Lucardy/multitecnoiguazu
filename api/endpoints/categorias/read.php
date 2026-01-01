<?php
require_once __DIR__ . '/../../config/error_log.php';
require_once __DIR__ . '/../../controllers/CategoriaController.php';
require_once __DIR__ . '/../../utils/Response.php';

// Habilitar reporte de errores
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Log para depuración
log_error("Iniciando endpoint read.php de categorías");
log_error("Método de la petición: " . $_SERVER['REQUEST_METHOD']);

// Verificar que sea una petición GET
if($_SERVER['REQUEST_METHOD'] !== 'GET') {
    log_error("Método no permitido: " . $_SERVER['REQUEST_METHOD']);
    Response::methodNotAllowed();
}

try {
    log_error("Creando instancia de CategoriaController");
    $controller = new CategoriaController();
    
    // Si hay un ID en la URL, obtener una categoría específica
    if(isset($_GET['id'])) {
        log_error("Obteniendo categoría con ID: " . $_GET['id']);
        $controller->obtenerUno($_GET['id']);
    } else {
        // Si no hay ID, obtener todas las categorías
        log_error("Obteniendo todas las categorías");
        $controller->obtenerTodos();
    }
} catch (Exception $e) {
    log_error("Error en read.php de categorías: " . $e->getMessage());
    log_error("Stack trace: " . $e->getTraceAsString());
    Response::serverError($e->getMessage());
}
?> 