<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);

$id = uniqid('d_');
$name = $input['name'] ?? '';
$email = $input['email'] ?? '';
$phone = $input['phone'] ?? '';
$password = $input['password'] ?? '';
$vehicleNumber = $input['vehicleNumber'] ?? '';
$vehicleType = $input['vehicleType'] ?? '';

// Validate required fields
if (empty($name) || empty($email) || empty($phone) || empty($password) || empty($vehicleNumber) || empty($vehicleType)) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

// Hash password for security
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare("INSERT INTO drivers (id, name, email, phone, password, vehicleNumber, vehicleType, isAvailable) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
    $stmt->execute([$id, $name, $email, $phone, $hashedPassword, $vehicleNumber, $vehicleType]);
    
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
