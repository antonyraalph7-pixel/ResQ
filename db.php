<?php
require_once 'cors.php';

// ---------------------------------------------------------
// TODO: CHANGE THESE VALUES AFTER CREATING DATABASE ON HOSTING
// ---------------------------------------------------------
// Local Server Credentials (WampServer)
$host = '127.0.0.1';      // Use IP to ensure IPv4
$db = 'resq_db';        // Ensure you created this DB in phpMyAdmin
$user = 'root';           // Default WampServer user
$pass = '';               // Default WampServer password

// InfinityFree Credentials (commented out)
// $host = 'sql100.infinityfree.com';
// $db   = 'if0_40837552_resq';
// $user = 'if0_40837552';
// $pass = 'Good1404';
// ---------------------------------------------------------

$charset = 'utf8mb4';
$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    // Return JSON error so the app knows what happened
    echo json_encode(['success' => false, 'message' => 'Database Connection Failed: ' . $e->getMessage()]);
    exit;
}
?>