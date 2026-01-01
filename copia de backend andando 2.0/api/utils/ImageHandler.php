<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/Response.php';

class ImageHandler {
    private $uploadDir;
    private $allowedTypes;
    private $maxFileSize;

    public function __construct() {
        $this->uploadDir = __DIR__ . '/../uploads/';
        $this->allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
        $this->maxFileSize = 5 * 1024 * 1024; // 5MB
    }

    public function uploadImage($file) {
        try {
            // Validar que sea una imagen
            if (!isset($file['type']) || !in_array($file['type'], $this->allowedTypes)) {
                Response::error('Tipo de archivo no permitido. Solo se permiten imágenes JPG, PNG y GIF.');
            }

            // Validar tamaño
            if ($file['size'] > $this->maxFileSize) {
                Response::error('El archivo es demasiado grande. El tamaño máximo permitido es 5MB.');
            }

            // Generar nombre único para el archivo
            $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
            $fileName = uniqid() . '_' . time() . '.' . $extension;
            $filePath = $this->uploadDir . $fileName;

            // Mover el archivo
            if (move_uploaded_file($file['tmp_name'], $filePath)) {
                // Devolver la ruta relativa para guardar en la base de datos
                return 'uploads/' . $fileName;
            } else {
                Response::error('Error al guardar la imagen.');
            }
        } catch (Exception $e) {
            Response::serverError('Error al procesar la imagen: ' . $e->getMessage());
        }
    }

    public function deleteImage($imagePath) {
        try {
            if ($imagePath && file_exists(__DIR__ . '/../' . $imagePath)) {
                unlink(__DIR__ . '/../' . $imagePath);
            }
        } catch (Exception $e) {
            // Solo logueamos el error pero no lo propagamos
            error_log('Error al eliminar imagen: ' . $e->getMessage());
        }
    }

    public function updateImage($oldImagePath, $newFile) {
        try {
            // Eliminar la imagen anterior si existe
            $this->deleteImage($oldImagePath);

            // Subir la nueva imagen
            return $this->uploadImage($newFile);
        } catch (Exception $e) {
            Response::serverError('Error al actualizar la imagen: ' . $e->getMessage());
        }
    }
}
?> 