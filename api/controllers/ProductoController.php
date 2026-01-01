<?php
// Archivo base para el controlador de Productos
require_once __DIR__ . '/../models/Producto.php';
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../config/error_log.php';

class ProductoController {
    private $modelo;

    public function __construct() {
        try {
            log_error("Iniciando ProductoController");
            $this->modelo = new Producto();
            log_error("Modelo Producto creado exitosamente");
        } catch (Exception $e) {
            log_error("Error al crear ProductoController: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw $e;
        }
    }

    public function obtenerTodos() {
        try {
            log_error("Intentando obtener todos los productos");
            $stmt = $this->modelo->leer();
            $productos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            log_error("Productos obtenidos: " . count($productos));
            Response::success($productos, 'Productos obtenidos exitosamente');
        } catch (Exception $e) {
            log_error("Error al obtener productos: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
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
                    "precio_x5" => $this->modelo->precio_x5,
                    "precio_x10" => $this->modelo->precio_x10,
                    "precio_x20" => $this->modelo->precio_x20,
                    "precio_x30" => $this->modelo->precio_x30,
                    "imagen" => $this->modelo->imagen,
                    "talles" => $this->modelo->talles,
                    "estado" => $this->modelo->estado,
                    "created_at" => $this->modelo->created_at,
                    "updated_at" => $this->modelo->updated_at
                ];
                return $producto;
            } else {
                return null;
            }
        } catch (Exception $e) {
            log_error("Error en obtenerUno: " . $e->getMessage());
            throw $e;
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
            $this->modelo->precio_x5 = $datos->precio_x5 === '' ? null : $datos->precio_x5;
            $this->modelo->precio_x10 = $datos->precio_x10 === '' ? null : $datos->precio_x10;
            $this->modelo->precio_x20 = $datos->precio_x20 === '' ? null : $datos->precio_x20;
            $this->modelo->precio_x30 = $datos->precio_x30 === '' ? null : $datos->precio_x30;
            $this->modelo->imagen = $datos->imagen ?? null;
            $this->modelo->talles = $datos->talles ?? null;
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
            $this->modelo->precio_x5 = $datos->precio_x5 ?? null;
            $this->modelo->precio_x10 = $datos->precio_x10 ?? null;
            $this->modelo->precio_x20 = $datos->precio_x20 ?? null;
            $this->modelo->precio_x30 = $datos->precio_x30 ?? null;
            $this->modelo->imagen = $datos->imagen ?? null;
            $this->modelo->talles = $datos->talles ?? null;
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