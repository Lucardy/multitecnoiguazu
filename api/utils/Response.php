<?php
require_once __DIR__ . '/../config/cors.php';

class Response {
    public static function json($data, $status = 200) {
        // Usar la clase CORS para manejar los headers
        $cors = new CORS();
        $cors->handleCORS();

        // Si es una petición OPTIONS, solo devolver los headers
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit();
        }
        // Establecer headers JSON y no-cache
        CORS::setSuccessHeaders($status);
        // Asegurar que proxies/CDN no sirvan contenido viejo
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        header('Pragma: no-cache');
        echo json_encode($data);
        exit();
    }

    public static function success($data = null, $message = 'Operación exitosa') {
        self::json([
            'status' => 'success',
            'message' => $message,
            'data' => $data
        ]);
    }

    public static function error($message = 'Error en la operación', $status = 400) {
        self::json([
            'status' => 'error',
            'message' => $message
        ], $status);
    }

    public static function notFound($message = 'Recurso no encontrado') {
        self::error($message, 404);
    }

    public static function methodNotAllowed($message = 'Método no permitido') {
        self::error($message, 405);
    }

    public static function serverError($message = 'Error interno del servidor') {
        self::error($message, 500);
    }
} 