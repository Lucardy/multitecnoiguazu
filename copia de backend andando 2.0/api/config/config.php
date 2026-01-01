<?php
// Configuración del entorno
define('ENVIRONMENT', 'development'); // 'development' o 'production'

// Configuración de URLs
$config = [
    'development' => [
        'base_url' => 'http://localhost/multitecnoiguazu',
        'api_url' => 'http://localhost/multitecnoiguazu/api'
    ],
    'production' => [
        'base_url' => 'http://www.multitecnoiguazu.com',
        'api_url' => 'http://www.multitecnoiguazu.com/api'
    ]
];

// Configuración de la base de datos
$db_config = [
    'development' => [
        'host' => 'localhost',
        'db_name' => 'multitecno_iguazu',
        'username' => 'root',
        'password' => ''
    ],
    'production' => [
        'host' => 'localhost', // Cambiar según el hosting
        'db_name' => 'multitecno_iguazu',
        'username' => '', // Cambiar según el hosting
        'password' => ''  // Cambiar según el hosting
    ]
];

// Constantes globales
define('BASE_URL', $config[ENVIRONMENT]['base_url']);
define('API_URL', $config[ENVIRONMENT]['api_url']);

// Configuración de CORS
define('ALLOWED_ORIGINS', [
    'http://localhost:5173', // Para desarrollo con Vite
    'http://localhost/multitecnoiguazu',
    'http://www.multitecnoiguazu.com'
]);

// Configuración de rutas de archivos
define('ROOT_PATH', dirname(__DIR__));
define('UPLOADS_PATH', ROOT_PATH . '/uploads');
define('IMAGES_PATH', UPLOADS_PATH . '/images');

// Crear directorios si no existen
if (!file_exists(UPLOADS_PATH)) {
    mkdir(UPLOADS_PATH, 0777, true);
}
if (!file_exists(IMAGES_PATH)) {
    mkdir(IMAGES_PATH, 0777, true);
}
?> 