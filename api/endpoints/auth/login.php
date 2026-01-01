<?php
// Habilitar reporte de errores
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once '../../config/cors.php';
require_once '../../controllers/AuthController.php';
require_once '../../config/error_log.php';

// Log para depuración
log_error("Iniciando proceso de login");
log_error("Método de la petición: " . $_SERVER['REQUEST_METHOD']);

// Verificar que sea una petición POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    log_error("Método no permitido: " . $_SERVER['REQUEST_METHOD']);
    CORS::setErrorHeaders(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Método no permitido'
    ]);
    exit;
}

try {
    // Obtener y decodificar el JSON del body
    $json = file_get_contents('php://input');
    log_error("JSON recibido: " . $json);
    
    $data = json_decode($json, true);
    if (json_last_error() !== JSON_ERROR_NONE) {
        throw new Exception('Error al decodificar JSON: ' . json_last_error_msg());
    }

    // Log para depuración
    log_error("Datos decodificados: " . print_r($data, true));

    // Validar que se hayan enviado los campos requeridos
    if (!isset($data['email']) || !isset($data['password'])) {
        log_error("Campos requeridos faltantes");
        CORS::setErrorHeaders(400);
        echo json_encode([
            'status' => 'error',
            'message' => 'Email y password son requeridos'
        ]);
        exit;
    }

    log_error("Intentando login con email: " . $data['email']);
    $authController = new AuthController();
    $resultado = $authController->login($data['email'], $data['password']);
    
    // Log para depuración
    log_error("Resultado del login: " . print_r($resultado, true));
    
    // Si hay error, establecer el código de estado HTTP apropiado
    if ($resultado['status'] === 'error') {
        log_error("Login fallido: " . $resultado['message']);
        CORS::setErrorHeaders(401);
    } else {
        log_error("Login exitoso");
        CORS::setSuccessHeaders(200);
    }
    
    // Enviar la respuesta
    $response = json_encode($resultado);
    if ($response === false) {
        throw new Exception('Error al codificar respuesta JSON: ' . json_last_error_msg());
    }
    log_error("Respuesta a enviar: " . $response);
    echo $response;

} catch (Exception $e) {
    log_error("Error en login.php: " . $e->getMessage());
    log_error("Stack trace: " . $e->getTraceAsString());
    
    CORS::setErrorHeaders(500);
    $error_response = [
        'status' => 'error',
        'message' => 'Error en el servidor: ' . $e->getMessage()
    ];
    log_error("Enviando respuesta de error: " . json_encode($error_response));
    echo json_encode($error_response);
} 