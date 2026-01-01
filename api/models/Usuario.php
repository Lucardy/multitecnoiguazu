<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../config/error_log.php';

class Usuario {
    private $conn;
    private $table = 'usuarios';

    public function __construct() {
        try {
            log_error("Inicializando modelo Usuario");
            $database = new Database();
            $this->conn = $database->getConnection();
            log_error("Conexión a base de datos establecida correctamente");
        } catch (Exception $e) {
            log_error("Error al conectar a la base de datos: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al conectar a la base de datos");
        }
    }

    public function login($email, $password) {
        try {
            // Log para depuración
            log_error("Intentando login para email: " . $email);

            $query = "SELECT u.*, r.nombre as rol_nombre 
                     FROM " . $this->table . " u 
                     LEFT JOIN roles r ON u.rol_id = r.id 
                     WHERE u.email = :email AND u.activo = 1";

            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':email', $email);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                $row = $stmt->fetch(PDO::FETCH_ASSOC);
                
                // Log para depuración (sin la contraseña)
                $log_data = $row;
                unset($log_data['password']);
                log_error("Usuario encontrado: " . json_encode($log_data));

                if (password_verify($password, $row['password'])) {
                    // No devolver la contraseña en la respuesta
                    unset($row['password']);
                    return $row;
                } else {
                    log_error("Contraseña incorrecta para email: " . $email);
                }
            } else {
                log_error("Usuario no encontrado para email: " . $email);
            }

            return false;
        } catch (Exception $e) {
            log_error("Error en login: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al intentar iniciar sesión");
        }
    }

    public function crear($datos) {
        try {
            // Validar datos requeridos
            if (!isset($datos['email']) || !isset($datos['password'])) {
                throw new Exception("Email y password son requeridos");
            }

            // Verificar si el email ya existe
            $query = "SELECT id FROM " . $this->table . " WHERE email = :email";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':email', $datos['email']);
            $stmt->execute();

            if ($stmt->rowCount() > 0) {
                throw new Exception("El email ya está registrado");
            }

            // Hash de la contraseña
            $password_hash = password_hash($datos['password'], PASSWORD_DEFAULT);

            $query = "INSERT INTO " . $this->table . " 
                     (nombre, apellido, email, password, rol_id, activo, created_at, updated_at) 
                     VALUES 
                     (:nombre, :apellido, :email, :password, :rol_id, 1, NOW(), NOW())";

            $stmt = $this->conn->prepare($query);

            // Limpiar y vincular datos
            $nombre = htmlspecialchars(strip_tags($datos['nombre']));
            $apellido = htmlspecialchars(strip_tags($datos['apellido']));
            $email = htmlspecialchars(strip_tags($datos['email']));
            $rol_id = (int)$datos['rol_id'];

            $stmt->bindParam(':nombre', $nombre);
            $stmt->bindParam(':apellido', $apellido);
            $stmt->bindParam(':email', $email);
            $stmt->bindParam(':password', $password_hash);
            $stmt->bindParam(':rol_id', $rol_id);

            if ($stmt->execute()) {
                return $this->conn->lastInsertId();
            }

            return false;
        } catch (Exception $e) {
            log_error("Error al crear usuario: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error al crear el usuario: " . $e->getMessage());
        }
    }

    public function obtenerPorId($id) {
        $query = "SELECT u.*, r.nombre as rol_nombre 
                 FROM " . $this->table . " u 
                 JOIN roles r ON u.rol_id = r.id 
                 WHERE u.id = :id AND u.activo = 1";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $id);
        $stmt->execute();

        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($usuario) {
            unset($usuario['password']);
        }
        return $usuario;
    }

    public function actualizar($id, $datos) {
        $query = "UPDATE " . $this->table . " 
                 SET nombre = :nombre, 
                     apellido = :apellido, 
                     email = :email, 
                     rol_id = :rol_id 
                 WHERE id = :id";

        $stmt = $this->conn->prepare($query);

        // Vincular parámetros
        $stmt->bindParam(':nombre', $datos['nombre']);
        $stmt->bindParam(':apellido', $datos['apellido']);
        $stmt->bindParam(':email', $datos['email']);
        $stmt->bindParam(':rol_id', $datos['rol_id']);
        $stmt->bindParam(':id', $id);

        return $stmt->execute();
    }

    public function cambiarPassword($id, $nuevaPassword) {
        $query = "UPDATE " . $this->table . " 
                 SET password = :password 
                 WHERE id = :id";

        $stmt = $this->conn->prepare($query);
        
        $hashedPassword = password_hash($nuevaPassword, PASSWORD_DEFAULT);
        
        $stmt->bindParam(':password', $hashedPassword);
        $stmt->bindParam(':id', $id);

        return $stmt->execute();
    }

    public function desactivar($id) {
        $query = "UPDATE " . $this->table . " 
                 SET activo = 0 
                 WHERE id = :id";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':id', $id);

        return $stmt->execute();
    }
} 