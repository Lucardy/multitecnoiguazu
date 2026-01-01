<?php
class Response {
    public static function json($data, $status = 200) {
        header('Content-Type: application/json');
        http_response_code($status);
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