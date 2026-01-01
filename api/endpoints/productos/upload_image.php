<?php
require_once __DIR__ . '/../../utils/ImageHandler.php';
require_once __DIR__ . '/../../utils/Response.php';

// Verificar que sea una petición POST
if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    Response::methodNotAllowed();
}

try {
    // Verificar que se haya enviado un archivo
    if (!isset($_FILES['imagen'])) {
        Response::error('No se ha enviado ninguna imagen');
    }

    // Procesar la imagen
    $imageHandler = new ImageHandler();
    $imagePath = $imageHandler->uploadImage($_FILES['imagen']);

    // Devolver la ruta de la imagen
    Response::success(['imagePath' => $imagePath], 'Imagen subida exitosamente');
} catch (Exception $e) {
    Response::serverError($e->getMessage());
}
?> 