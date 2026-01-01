<?php
$password = 'password123';
$hash = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';

echo "Password: " . $password . "\n";
echo "Hash almacenado: " . $hash . "\n";
echo "Verificación: " . (password_verify($password, $hash) ? "Correcto" : "Incorrecto") . "\n";

// Generar un nuevo hash para comparar
$new_hash = password_hash($password, PASSWORD_DEFAULT);
echo "\nNuevo hash generado: " . $new_hash . "\n";
echo "Verificación con nuevo hash: " . (password_verify($password, $new_hash) ? "Correcto" : "Incorrecto") . "\n"; 