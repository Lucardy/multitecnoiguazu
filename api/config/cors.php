<?php
require_once __DIR__ . '/config.php';

class CORS {
    private static $allowed_origins = [
        'http://localhost:5173',
        'http://localhost',
        'https://www.multitecnoiguazu.com',
        'https://multitecnoiguazu.com'
    ];

    public static function handleCORS() {
        // Obtener el origen de la petición
        $origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
        
        // Verificar si el origen está permitido
        if (in_array($origin, self::$allowed_origins)) {
            header("Access-Control-Allow-Origin: " . $origin);
            header("Access-Control-Allow-Credentials: true");
            header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
            header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
            header("Access-Control-Max-Age: 3600");
        }

        // Manejar preflight requests
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit();
        }
    }

    public static function setJSONHeaders() {
        header('Content-Type: application/json; charset=UTF-8');
        header('Cache-Control: no-store, no-cache, must-revalidate');
        header('Pragma: no-cache');
        header('Expires: Thu, 19 Nov 1981 08:52:00 GMT');
    }

    public static function setErrorHeaders($code = 400) {
        http_response_code($code);
        self::setJSONHeaders();
    }

    public static function setSuccessHeaders($code = 200) {
        http_response_code($code);
        self::setJSONHeaders();
    }
}

// Aplicar CORS a todas las peticiones
CORS::handleCORS();
?> 