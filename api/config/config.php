<?php
// Detectar el entorno basado en el dominio
$host = $_SERVER['HTTP_HOST'];
define('ENVIRONMENT', strpos($host, 'localhost') !== false ? 'development' : 'production');

// Configuración de URLs
$config = [
    'development' => [
        'base_url' => 'http://localhost/multitecnoiguazu',
        'api_url' => 'http://localhost/multitecnoiguazu/api'
    ],
    'production' => [
        'base_url' => 'https://www.multitecnoiguazu.com',
        'api_url' => 'https://www.multitecnoiguazu.com/api'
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
        'host' => 'localhost',
        'db_name' => 'u239851822_multitecno',
        'username' => 'u239851822_lucardy7',
        'password' => 'g&@!2swB3I='
    ]
];

// Constantes globales
define('BASE_URL', $config[ENVIRONMENT]['base_url']);
define('API_URL', $config[ENVIRONMENT]['api_url']);

// Constantes de la base de datos
define('DB_HOST_DEV', $db_config['development']['host']);
define('DB_NAME_DEV', $db_config['development']['db_name']);
define('DB_USER_DEV', $db_config['development']['username']);
define('DB_PASS_DEV', $db_config['development']['password']);

define('DB_HOST_PROD', $db_config['production']['host']);
define('DB_NAME_PROD', $db_config['production']['db_name']);
define('DB_USER_PROD', $db_config['production']['username']);
define('DB_PASS_PROD', $db_config['production']['password']);

// Configuración de CORS
define('ALLOWED_ORIGINS', [
    'http://localhost:5173',           // Desarrollo local con Vite
    'http://localhost',                // Desarrollo local sin puerto
    'https://www.multitecnoiguazu.com' // Producción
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