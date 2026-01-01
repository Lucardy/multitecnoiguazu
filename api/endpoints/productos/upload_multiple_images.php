<?php
require_once __DIR__ . '/../../utils/ImageHandler.php';
require_once __DIR__ . '/../../utils/Response.php';
require_once __DIR__ . '/../../controllers/ProductoImagenController.php';

// Verificar que sea una petición POST
if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::methodNotAllowed();
}

try {
    // Verificar que se haya enviado al menos un archivo y el ID del producto
    if (!isset($_FILES['imagenes']) || !isset($_POST['producto_id'])) {
        Response::error('Faltan datos requeridos: imágenes o ID del producto');
    }

    $producto_id = $_POST['producto_id'];
    $imagenes = $_FILES['imagenes'];
    $imageHandler = new ImageHandler();
    $productoImagenController = new ProductoImagenController();

    $rutas_imagenes = [];
    
    // Procesar cada imagen
    for ($i = 0; $i < count($imagenes['name']); $i++) {
        $imagen = [
            'name' => $imagenes['name'][$i],
            'type' => $imagenes['type'][$i],
            'tmp_name' => $imagenes['tmp_name'][$i],
            'error' => $imagenes['error'][$i],
            'size' => $imagenes['size'][$i]
        ];

        // Subir la imagen
        $imagePath = $imageHandler->uploadImage($imagen);
        
        // Guardar la relación en la base de datos
        $productoImagenController->agregarImagen($producto_id, $imagePath);
        
        $rutas_imagenes[] = $imagePath;
    }

    // Devolver las rutas de las imágenes
    Response::success(['imagePaths' => $rutas_imagenes], 'Imágenes subidas exitosamente');
} catch (Exception $e) {
    Response::serverError($e->getMessage());
}
?> 