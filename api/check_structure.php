<?php
// Habilitar reporte de errores
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

echo "<h1>Verificación de Estructura</h1>";

// Función para verificar archivo
function checkFile($path) {
    echo "Verificando: $path<br>";
    if (file_exists($path)) {
        echo "✅ Existe<br>";
        echo "Permisos: " . substr(sprintf('%o', fileperms($path)), -4) . "<br>";
    } else {
        echo "❌ No existe<br>";
    }
    echo "<br>";
}

// Verificar directorios principales
$dirs = [
    __DIR__,
    __DIR__ . '/config',
    __DIR__ . '/models',
    __DIR__ . '/controllers',
    __DIR__ . '/endpoints',
    __DIR__ . '/endpoints/auth',
    __DIR__ . '/logs'
];

foreach ($dirs as $dir) {
    echo "Verificando directorio: $dir<br>";
    if (is_dir($dir)) {
        echo "✅ Existe<br>";
        echo "Permisos: " . substr(sprintf('%o', fileperms($dir)), -4) . "<br>";
    } else {
        echo "❌ No existe<br>";
        // Intentar crear el directorio
        if (mkdir($dir, 0777, true)) {
            echo "✅ Creado exitosamente<br>";
        } else {
            echo "❌ No se pudo crear<br>";
        }
    }
    echo "<br>";
}

// Verificar archivos importantes
$files = [
    __DIR__ . '/config/config.php',
    __DIR__ . '/config/Database.php',
    __DIR__ . '/config/cors.php',
    __DIR__ . '/models/Usuario.php',
    __DIR__ . '/controllers/AuthController.php',
    __DIR__ . '/endpoints/auth/login.php'
];

foreach ($files as $file) {
    checkFile($file);
}

// Verificar rutas absolutas
echo "<h2>Rutas Absolutas</h2>";
echo "Document Root: " . $_SERVER['DOCUMENT_ROOT'] . "<br>";
echo "Script Filename: " . $_SERVER['SCRIPT_FILENAME'] . "<br>";
echo "Current Directory: " . __DIR__ . "<br>";

// Verificar permisos de usuario
echo "<h2>Información de Usuario</h2>";
echo "Usuario actual: " . get_current_user() . "<br>";
echo "ID de usuario: " . getmyuid() . "<br>";
echo "ID de grupo: " . getmygid() . "<br>"; 