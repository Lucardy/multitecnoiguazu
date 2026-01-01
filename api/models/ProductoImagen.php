<?php
require_once __DIR__ . '/../config/Database.php';

class ProductoImagen {
    private $conn;
    private $table = 'producto_imagenes';

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function crear($data) {
        $query = "INSERT INTO " . $this->table . " (producto_id, ruta_imagen) VALUES (:producto_id, :ruta_imagen)";
        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(':producto_id', $data['producto_id']);
        $stmt->bindParam(':ruta_imagen', $data['ruta_imagen']);

        if($stmt->execute()) {
            return $this->conn->lastInsertId();
        }
        return false;
    }

    public function obtenerPorProducto($producto_id) {
        $query = "SELECT * FROM " . $this->table . " WHERE producto_id = :producto_id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':producto_id', $producto_id);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function eliminar($imagen_id) {
        $query = "DELETE FROM " . $this->table . " WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $imagen_id);
        
        return $stmt->execute();
    }
}
?> 