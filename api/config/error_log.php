<?php
// Definir la ruta del archivo de log
define('LOG_FILE', __DIR__ . '/../logs/error.log');

// Función para registrar errores
function log_error($message) {
    // Asegurarse de que el directorio de logs existe
    if (!is_dir(dirname(LOG_FILE))) {
        mkdir(dirname(LOG_FILE), 0777, true);
    }

    // Formatear el mensaje con fecha y hora
    $log_message = date('Y-m-d H:i:s') . " - " . $message . "\n";
    
    // Escribir en el archivo de log
    file_put_contents(LOG_FILE, $log_message, FILE_APPEND);
}

// Configurar el manejador de errores de PHP
set_error_handler(function($errno, $errstr, $errfile, $errline) {
    $message = "Error [$errno]: $errstr in $errfile on line $errline";
    log_error($message);
    return false;
});

// Configurar el manejador de excepciones no capturadas
set_exception_handler(function($e) {
    $message = "Uncaught Exception: " . $e->getMessage() . "\nStack trace: " . $e->getTraceAsString();
    log_error($message);
}); 