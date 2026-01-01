<?php
// Archivo base para el controlador de Categorias
require_once __DIR__ . '/../models/Categoria.php';
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../utils/Response.php';
require_once __DIR__ . '/../config/error_log.php';

class CategoriaController {
    private $modelo;

    public function __construct() {
        try {
            log_error("Inicializando CategoriaController");
            $this->modelo = new Categoria();
            log_error("CategoriaController inicializado correctamente");
        } catch (Exception $e) {
            log_error("Error al inicializar CategoriaController: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            Response::serverError("Error al inicializar el controlador de categorías");
        }
    }

    // Crear una nueva categoría
    public function crear() {
        try {
            log_error("Iniciando creación de categoría");
            $datos = json_decode(file_get_contents("php://input"), true);
            
            if (!$datos) {
                log_error("Datos inválidos en la petición");
                Response::badRequest("Datos inválidos");
                return;
            }
            
            log_error("Datos recibidos: " . json_encode($datos));
            
            if (!isset($datos['nombre'])) {
                log_error("Falta el campo 'nombre' en los datos");
                Response::badRequest("El nombre es requerido");
                return;
            }
            
            $resultado = $this->modelo->crear($datos);
            log_error("Categoría creada con ID: " . $resultado);
            Response::success($resultado, "Categoría creada exitosamente");
        } catch (Exception $e) {
            log_error("Error al crear categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            Response::serverError($e->getMessage());
        }
    }

    // Obtener todas las categorías
    public function obtenerTodos() {
        try {
            log_error("Obteniendo todas las categorías");
            $categorias = $this->modelo->obtenerTodos();
            log_error("Categorías obtenidas: " . json_encode($categorias));
            Response::success($categorias, "Categorías obtenidas exitosamente");
        } catch (Exception $e) {
            log_error("Error al obtener categorías: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            Response::serverError($e->getMessage());
        }
    }

    // Obtener una categoría específica
    public function obtenerUno($id) {
        try {
            log_error("Obteniendo categoría con ID: " . $id);
            $categoria = $this->modelo->obtenerUno($id);
            
            if (!$categoria) {
                log_error("Categoría no encontrada con ID: " . $id);
                Response::notFound("Categoría no encontrada");
                return;
            }
            
            log_error("Categoría encontrada: " . json_encode($categoria));
            Response::success($categoria, "Categoría obtenida exitosamente");
        } catch (Exception $e) {
            log_error("Error al obtener categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            Response::serverError($e->getMessage());
        }
    }

    // Actualizar una categoría
    public function actualizar($id) {
        try {
            log_error("Iniciando actualización de categoría con ID: " . $id);
            $datos = json_decode(file_get_contents("php://input"), true);
            
            if (!$datos) {
                log_error("Datos inválidos en la petición");
                Response::badRequest("Datos inválidos");
                return;
            }
            
            log_error("Datos recibidos para actualización: " . json_encode($datos));
            
            if (!isset($datos['nombre'])) {
                log_error("Falta el campo 'nombre' en los datos");
                Response::badRequest("El nombre es requerido");
                return;
            }
            
            $resultado = $this->modelo->actualizar($id, $datos);
            
            if (!$resultado) {
                log_error("Categoría no encontrada para actualizar con ID: " . $id);
                Response::notFound("Categoría no encontrada");
                return;
            }
            
            log_error("Categoría actualizada correctamente");
            Response::success($resultado, "Categoría actualizada exitosamente");
        } catch (Exception $e) {
            log_error("Error al actualizar categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            Response::serverError($e->getMessage());
        }
    }

    // Eliminar una categoría
    public function eliminar($id) {
        try {
            log_error("Iniciando eliminación de categoría con ID: " . $id);
            $resultado = $this->modelo->eliminar($id);
            
            if (!$resultado) {
                log_error("Categoría no encontrada para eliminar con ID: " . $id);
                Response::notFound("Categoría no encontrada");
                return;
            }
            
            log_error("Categoría eliminada correctamente");
            Response::success($resultado, "Categoría eliminada exitosamente");
        } catch (Exception $e) {
            log_error("Error al eliminar categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            Response::serverError($e->getMessage());
        }
    }
}
?> 