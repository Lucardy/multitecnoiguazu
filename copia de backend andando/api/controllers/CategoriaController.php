<?php
// Archivo base para el controlador de Categorias
require_once __DIR__ . '/../models/Categoria.php';
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../utils/Response.php';

class CategoriaController {
    private $modelo;

    public function __construct() {
        $this->modelo = new Categoria();
    }

    // Crear una nueva categoría
    public function crear($datos) {
        try {
            $this->modelo->nombre = $datos->nombre;
            $this->modelo->descripcion = $datos->descripcion ?? null;
            $this->modelo->estado = $datos->estado ?? 'activo';

            if ($this->modelo->crear()) {
                Response::success(['id' => $this->modelo->id], 'Categoría creada exitosamente');
            } else {
                Response::error('No se pudo crear la categoría');
            }
        } catch (Exception $e) {
            Response::serverError('Error al crear la categoría: ' . $e->getMessage());
        }
    }

    // Obtener todas las categorías
    public function obtenerTodos() {
        try {
            $stmt = $this->modelo->leer();
            $categorias = $stmt->fetchAll(PDO::FETCH_ASSOC);
            Response::success($categorias, 'Categorías obtenidas exitosamente');
        } catch (Exception $e) {
            Response::serverError('Error al obtener las categorías: ' . $e->getMessage());
        }
    }

    // Obtener una categoría específica
    public function obtenerUno($id) {
        try {
            $this->modelo->id = $id;
            if ($this->modelo->leerUno()) {
                $categoria = [
                    "id" => $this->modelo->id,
                    "nombre" => $this->modelo->nombre,
                    "descripcion" => $this->modelo->descripcion,
                    "estado" => $this->modelo->estado,
                    "created_at" => $this->modelo->created_at,
                    "updated_at" => $this->modelo->updated_at
                ];
                Response::success($categoria, 'Categoría obtenida exitosamente');
            } else {
                Response::notFound('Categoría no encontrada');
            }
        } catch (Exception $e) {
            Response::serverError('Error al obtener la categoría: ' . $e->getMessage());
        }
    }

    // Actualizar una categoría
    public function actualizar($id, $datos) {
        try {
            $this->modelo->id = $id;
            $this->modelo->nombre = $datos->nombre;
            $this->modelo->descripcion = $datos->descripcion ?? null;
            $this->modelo->estado = $datos->estado ?? 'activo';

            if ($this->modelo->actualizar()) {
                Response::success(null, 'Categoría actualizada exitosamente');
            } else {
                Response::error('No se pudo actualizar la categoría');
            }
        } catch (Exception $e) {
            Response::serverError('Error al actualizar la categoría: ' . $e->getMessage());
        }
    }

    // Eliminar una categoría
    public function eliminar($id) {
        try {
            $this->modelo->id = $id;
            if ($this->modelo->eliminar()) {
                Response::success(null, 'Categoría eliminada exitosamente');
            } else {
                Response::error('No se pudo eliminar la categoría');
            }
        } catch (Exception $e) {
            Response::serverError('Error al eliminar la categoría: ' . $e->getMessage());
        }
    }
}
?> 