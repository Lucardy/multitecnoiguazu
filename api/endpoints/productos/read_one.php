<?php
require_once __DIR__ . '/../../controllers/ProductoController.php';
require_once __DIR__ . '/../../controllers/ProductoImagenController.php';
require_once __DIR__ . '/../../utils/Response.php';
require_once __DIR__ . '/../../config/error_log.php';

// Verificar que sea una petición GET
if($_SERVER['REQUEST_METHOD'] !== 'GET') {
    Response::methodNotAllowed();
}

try {
    // Verificar que se haya enviado el ID
    if (!isset($_GET['id'])) {
        Response::error('ID del producto no proporcionado');
    }

    $id = $_GET['id'];
    
    // Obtener el producto
    $controller = new ProductoController();
    $producto = $controller->obtenerUno($id);

    if (!$producto) {
        Response::error('Producto no encontrado');
    }

    // Log para depuración
    log_error("Producto obtenido: " . json_encode($producto));

    // Obtener las imágenes adicionales
    $imagenController = new ProductoImagenController();
    $imagenes = $imagenController->obtenerImagenes($id);

    // Agregar las imágenes adicionales al producto
    $producto['imagenes_adicionales'] = array_map(function($imagen) {
        return $imagen['ruta_imagen'];
    }, $imagenes);

    // Log para depuración
    log_error("Producto final con imágenes: " . json_encode($producto));

    Response::success($producto, 'Producto obtenido exitosamente');
} catch (Exception $e) {
    log_error("Error en read_one.php: " . $e->getMessage());
    Response::serverError($e->getMessage());
}
?> 