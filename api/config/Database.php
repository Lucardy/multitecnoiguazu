<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/error_log.php';

class Database {
    private $host;
    private $db_name;
    private $username;
    private $password;
    private $conn;

    public function __construct() {
        try {
            // Obtener configuración según el entorno
            if (ENVIRONMENT === 'production') {
                $this->host = DB_HOST_PROD;
                $this->db_name = DB_NAME_PROD;
                $this->username = DB_USER_PROD;
                $this->password = DB_PASS_PROD;
            } else {
                $this->host = DB_HOST_DEV;
                $this->db_name = DB_NAME_DEV;
                $this->username = DB_USER_DEV;
                $this->password = DB_PASS_DEV;
            }

            // Log para depuración
            log_error("Intentando conectar a la base de datos en entorno: " . ENVIRONMENT);
            log_error("Host: " . $this->host);
            log_error("Database: " . $this->db_name);
            log_error("Username: " . $this->username);

            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password,
                array(
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8"
                )
            );

            log_error("Conexión exitosa a la base de datos");
        } catch(PDOException $e) {
            log_error("Error de conexión: " . $e->getMessage());
            log_error("Stack trace: " . $e->getTraceAsString());
            throw new Exception("Error de conexión a la base de datos");
        }
    }

    public function getConnection() {
        return $this->conn;
    }
}
?> 