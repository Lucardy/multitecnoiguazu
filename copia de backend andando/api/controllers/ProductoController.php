<?php
// Archivo base para el controlador de Productos
require_once __DIR__ . '/../models/Producto.php';
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../utils/Response.php';

class ProductoController {
    private $modelo;

    public function __construct() {
        $this->modelo = new Producto();
    }

    public function obtenerTodos() {
        try {
            $stmt = $this->modelo->leer();
            $productos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            Response::success($productos, 'Productos obtenidos exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al obtener los productos: ' . $e->getMessage());
        }
    }

    public function obtenerUno($id) {
        try {
            $this->modelo->id = $id;
            if ($this->modelo->leerUno()) {
                $producto = [
                    "id" => $this->modelo->id,
                    "categoria_id" => $this->modelo->categoria_id,
                    "nombre" => $this->modelo->nombre,
                    "descripcion" => $this->modelo->descripcion,
                    "precio" => $this->modelo->precio,
                    "imagen" => $this->modelo->imagen,
                    "estado" => $this->modelo->estado,
                    "created_at" => $this->modelo->created_at,
                    "updated_at" => $this->modelo->updated_at
                ];
                Response::success($producto, 'Producto obtenido exitosamente');
            } else {
                Response::notFound('Producto no encontrado');
            }
        } catch (Exception $e) {
            Response::serverError('Error al obtener el producto: ' . $e->getMessage());
        }
    }

    public function obtenerPorCategoria($categoria_id) {
        try {
            $stmt = $this->modelo->buscarPorCategoria($categoria_id);
            $productos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            Response::success($productos, 'Productos obtenidos exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al obtener los productos: ' . $e->getMessage());
        }
    }

    public function crear($datos) {
        try {
            $this->modelo->categoria_id = $datos->categoria_id;
            $this->modelo->nombre = $datos->nombre;
            $this->modelo->descripcion = $datos->descripcion ?? null;
            $this->modelo->precio = $datos->precio;
            $this->modelo->imagen = $datos->imagen ?? null;
            $this->modelo->estado = $datos->estado ?? 'activo';

            if ($this->modelo->crear()) {
                Response::success(['id' => $this->modelo->id], 'Producto creado exitosamente');
            } else {
                Response::error('No se pudo crear el producto');
            }
        } catch (Exception $e) {
            Response::serverError('Error al crear el producto: ' . $e->getMessage());
        }
    }

    public function actualizar($id, $datos) {
        try {
            $this->modelo->id = $id;
            $this->modelo->categoria_id = $datos->categoria_id;
            $this->modelo->nombre = $datos->nombre;
            $this->modelo->descripcion = $datos->descripcion ?? null;
            $this->modelo->precio = $datos->precio;
            $this->modelo->imagen = $datos->imagen ?? null;
            $this->modelo->estado = $datos->estado ?? 'activo';

            if ($this->modelo->actualizar()) {
                Response::success(null, 'Producto actualizado exitosamente');
            } else {
                Response::error('No se pudo actualizar el producto');
            }
        } catch (Exception $e) {
            Response::serverError('Error al actualizar el producto: ' . $e->getMessage());
        }
    }

    public function eliminar($id) {
        try {
            $this->modelo->id = $id;
            if ($this->modelo->eliminar()) {
                Response::success(null, 'Producto eliminado exitosamente');
            } else {
                Response::error('No se pudo eliminar el producto');
            }
        } catch (Exception $e) {
            Response::serverError('Error al eliminar el producto: ' . $e->getMessage());
        }
    }
}
?> 