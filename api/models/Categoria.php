<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../config/error_log.php';

class Categoria {
    private $conn;
    private $table_name = "categorias";

    public $id;
    public $nombre;
    public $descripcion;
    public $created_at;
    public $updated_at;

    public function __construct() {
        try {
            log_error("Inicializando modelo Categoria");
            $database = new Database();
            $this->conn = $database->getConnection();
            log_error("Conexión a base de datos establecida correctamente");
        } catch (Exception $e) {
            log_error("Error al conectar a la base de datos: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al conectar a la base de datos");
        }
    }

    // Crear una nueva categoría
    public function crear($datos) {
        try {
            log_error("Iniciando creación de categoría con datos: " . json_encode($datos));
            
            $query = "INSERT INTO " . $this->table_name . " 
                    (nombre, descripcion, created_at, updated_at) 
                    VALUES 
                    (:nombre, :descripcion, NOW(), NOW())";
            
            $stmt = $this->conn->prepare($query);
            
            $nombre = $datos['nombre'];
            $descripcion = $datos['descripcion'] ?? null;
            
            $stmt->bindParam(":nombre", $nombre);
            $stmt->bindParam(":descripcion", $descripcion);
            
            if($stmt->execute()) {
                log_error("Categoría creada exitosamente");
                return $this->conn->lastInsertId();
            }
            
            log_error("Error al ejecutar la consulta de creación");
            return false;
        } catch (Exception $e) {
            log_error("Error al crear categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al crear la categoría");
        }
    }

    // Leer todas las categorías
    public function obtenerTodos() {
        try {
            log_error("Obteniendo todas las categorías");
            
            $query = "SELECT * FROM " . $this->table_name . " ORDER BY nombre ASC";
            $stmt = $this->conn->prepare($query);
            $stmt->execute();
            
            $categorias = $stmt->fetchAll(PDO::FETCH_ASSOC);
            log_error("Categorías obtenidas: " . count($categorias));
            
            return $categorias;
        } catch (Exception $e) {
            log_error("Error al obtener categorías: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al obtener las categorías");
        }
    }

    // Leer una categoría específica
    public function obtenerUno($id) {
        try {
            log_error("Obteniendo categoría con ID: " . $id);
            
            $query = "SELECT * FROM " . $this->table_name . " WHERE id = :id";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":id", $id);
            $stmt->execute();
            
            $categoria = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if($categoria) {
                log_error("Categoría encontrada: " . json_encode($categoria));
            } else {
                log_error("Categoría no encontrada con ID: " . $id);
            }
            
            return $categoria;
        } catch (Exception $e) {
            log_error("Error al obtener categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al obtener la categoría");
        }
    }

    // Actualizar una categoría
    public function actualizar($id, $datos) {
        try {
            log_error("Actualizando categoría con ID: " . $id . " y datos: " . json_encode($datos));
            
            $query = "UPDATE " . $this->table_name . "
                    SET nombre = :nombre,
                        descripcion = :descripcion,
                        updated_at = NOW()
                    WHERE id = :id";
            
            $stmt = $this->conn->prepare($query);
            
            $nombre = $datos['nombre'];
            $descripcion = $datos['descripcion'] ?? null;
            
            $stmt->bindParam(":nombre", $nombre);
            $stmt->bindParam(":descripcion", $descripcion);
            $stmt->bindParam(":id", $id);
            
            if($stmt->execute()) {
                log_error("Categoría actualizada exitosamente");
                return $this->obtenerUno($id);
            }
            
            log_error("Error al ejecutar la consulta de actualización");
            return false;
        } catch (Exception $e) {
            log_error("Error al actualizar categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al actualizar la categoría");
        }
    }

    // Eliminar una categoría
    public function eliminar($id) {
        try {
            log_error("Eliminando categoría con ID: " . $id);
            
            $query = "DELETE FROM " . $this->table_name . " WHERE id = :id";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(":id", $id);
            
            if($stmt->execute()) {
                log_error("Categoría eliminada exitosamente");
                return true;
            }
            
            log_error("Error al ejecutar la consulta de eliminación");
            return false;
        } catch (Exception $e) {
            log_error("Error al eliminar categoría: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al eliminar la categoría");
        }
    }
}
?> 