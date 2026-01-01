<?php
require_once __DIR__ . '/../models/ProductoImagen.php';

class ProductoImagenController {
    private $model;

    public function __construct() {
        $this->model = new ProductoImagen();
    }

    public function agregarImagen($producto_id, $ruta_imagen) {
        return $this->model->crear([
            'producto_id' => $producto_id,
            'ruta_imagen' => $ruta_imagen
        ]);
    }

    public function obtenerImagenes($producto_id) {
        return $this->model->obtenerPorProducto($producto_id);
    }

    public function eliminarImagen($imagen_id) {
        return $this->model->eliminar($imagen_id);
    }
}
?> 