<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';

class Producto {
    private $conn;
    private $table_name = "productos";

    public $id;
    public $categoria_id;
    public $nombre;
    public $descripcion;
    public $precio;
    public $precio_x5;
    public $precio_x10;
    public $precio_x20;
    public $precio_x30;
    public $imagen;
    public $talles;
    public $estado;
    public $created_at;
    public $updated_at;

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    // Crear un nuevo producto
    public function crear() {
        $query = "INSERT INTO " . $this->table_name . " 
                (categoria_id, nombre, descripcion, precio, precio_x5, precio_x10, precio_x20, precio_x30, imagen, talles, estado) 
                VALUES 
                (:categoria_id, :nombre, :descripcion, :precio, :precio_x5, :precio_x10, :precio_x20, :precio_x30, :imagen, :talles, :estado)";

        $stmt = $this->conn->prepare($query);

        // Limpiar datos
        $this->categoria_id = htmlspecialchars(strip_tags($this->categoria_id));
        $this->nombre = htmlspecialchars(strip_tags($this->nombre));
        $this->descripcion = htmlspecialchars(strip_tags($this->descripcion));
        $this->precio = htmlspecialchars(strip_tags($this->precio));
        $this->precio_x5 = $this->precio_x5 ? htmlspecialchars(strip_tags($this->precio_x5)) : null;
        $this->precio_x10 = $this->precio_x10 ? htmlspecialchars(strip_tags($this->precio_x10)) : null;
        $this->precio_x20 = $this->precio_x20 ? htmlspecialchars(strip_tags($this->precio_x20)) : null;
        $this->precio_x30 = $this->precio_x30 ? htmlspecialchars(strip_tags($this->precio_x30)) : null;
        $this->imagen = htmlspecialchars(strip_tags($this->imagen));
        $this->talles = $this->talles ? htmlspecialchars(strip_tags($this->talles)) : null;
        $this->estado = htmlspecialchars(strip_tags($this->estado));

        // Vincular valores
        $stmt->bindParam(":categoria_id", $this->categoria_id);
        $stmt->bindParam(":nombre", $this->nombre);
        $stmt->bindParam(":descripcion", $this->descripcion);
        $stmt->bindParam(":precio", $this->precio);
        $stmt->bindParam(":precio_x5", $this->precio_x5);
        $stmt->bindParam(":precio_x10", $this->precio_x10);
        $stmt->bindParam(":precio_x20", $this->precio_x20);
        $stmt->bindParam(":precio_x30", $this->precio_x30);
        $stmt->bindParam(":imagen", $this->imagen);
        $stmt->bindParam(":talles", $this->talles);
        $stmt->bindParam(":estado", $this->estado);

        if($stmt->execute()) {
            $this->id = $this->conn->lastInsertId();
            return true;
        }
        return false;
    }

    // Leer todos los productos
    public function leer() {
        $query = "SELECT p.*, c.nombre as categoria_nombre 
                FROM " . $this->table_name . " p
                LEFT JOIN categorias c ON p.categoria_id = c.id
                ORDER BY p.nombre";
        
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    // Leer un producto específico
    public function leerUno() {
        $query = "SELECT p.*, c.nombre as categoria_nombre 
                FROM " . $this->table_name . " p
                LEFT JOIN categorias c ON p.categoria_id = c.id
                WHERE p.id = ? 
                LIMIT 0,1";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();
        
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if($row) {
            $this->categoria_id = $row['categoria_id'];
            $this->nombre = $row['nombre'];
            $this->descripcion = $row['descripcion'];
            $this->precio = $row['precio'];
            $this->precio_x5 = $row['precio_x5'];
            $this->precio_x10 = $row['precio_x10'];
            $this->precio_x20 = $row['precio_x20'];
            $this->precio_x30 = $row['precio_x30'];
            $this->imagen = $row['imagen'];
            $this->talles = $row['talles'];
            $this->estado = $row['estado'];
            $this->created_at = $row['created_at'];
            $this->updated_at = $row['updated_at'];
            return true;
        }
        return false;
    }

    // Actualizar un producto
    public function actualizar() {
        $query = "UPDATE " . $this->table_name . "
                SET
                    categoria_id = :categoria_id,
                    nombre = :nombre,
                    descripcion = :descripcion,
                    precio = :precio,
                    precio_x5 = :precio_x5,
                    precio_x10 = :precio_x10,
                    precio_x20 = :precio_x20,
                    precio_x30 = :precio_x30,
                    imagen = :imagen,
                    talles = :talles,
                    estado = :estado
                WHERE
                    id = :id";

        $stmt = $this->conn->prepare($query);

        // Limpiar datos
        $this->categoria_id = htmlspecialchars(strip_tags($this->categoria_id));
        $this->nombre = htmlspecialchars(strip_tags($this->nombre));
        $this->descripcion = htmlspecialchars(strip_tags($this->descripcion));
        $this->precio = htmlspecialchars(strip_tags($this->precio));
        $this->precio_x5 = htmlspecialchars(strip_tags($this->precio_x5));
        $this->precio_x10 = htmlspecialchars(strip_tags($this->precio_x10));
        $this->precio_x20 = htmlspecialchars(strip_tags($this->precio_x20));
        $this->precio_x30 = htmlspecialchars(strip_tags($this->precio_x30));
        $this->imagen = htmlspecialchars(strip_tags($this->imagen));
        $this->talles = htmlspecialchars(strip_tags($this->talles));
        $this->estado = htmlspecialchars(strip_tags($this->estado));
        $this->id = htmlspecialchars(strip_tags($this->id));

        // Vincular valores
        $stmt->bindParam(":categoria_id", $this->categoria_id);
        $stmt->bindParam(":nombre", $this->nombre);
        $stmt->bindParam(":descripcion", $this->descripcion);
        $stmt->bindParam(":precio", $this->precio);
        $stmt->bindParam(":precio_x5", $this->precio_x5);
        $stmt->bindParam(":precio_x10", $this->precio_x10);
        $stmt->bindParam(":precio_x20", $this->precio_x20);
        $stmt->bindParam(":precio_x30", $this->precio_x30);
        $stmt->bindParam(":imagen", $this->imagen);
        $stmt->bindParam(":talles", $this->talles);
        $stmt->bindParam(":estado", $this->estado);
        $stmt->bindParam(":id", $this->id);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Eliminar un producto
    public function eliminar() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        
        $this->id = htmlspecialchars(strip_tags($this->id));
        $stmt->bindParam(1, $this->id);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    // Buscar productos por categoría
    public function buscarPorCategoria($categoria_id) {
        $query = "SELECT p.*, c.nombre as categoria_nombre 
                FROM " . $this->table_name . " p
                LEFT JOIN categorias c ON p.categoria_id = c.id
                WHERE p.categoria_id = ?
                ORDER BY p.nombre";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $categoria_id);
        $stmt->execute();
        return $stmt;
    }
}
?> 