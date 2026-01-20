<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
$email = $input['email'] ?? '';
$password = $input['password'] ?? '';

$stmt = $pdo->prepare("SELECT * FROM drivers WHERE email = ?");
$stmt->execute([$email]);
$driver = $stmt->fetch();

// Check if driver exists and verify password (supports both hashed and plain text for backward compatibility)
$passwordValid = false;
if ($driver) {
    // Try password_verify first (for hashed passwords)
    if (password_verify($password, $driver['password'])) {
        $passwordValid = true;
    }
    // Fallback to plain text comparison for existing data (backward compatibility)
    elseif ($password === $driver['password']) {
        $passwordValid = true;
        // Upgrade to hashed password
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $updatePwd = $pdo->prepare("UPDATE drivers SET password = ? WHERE id = ?");
        $updatePwd->execute([$hashedPassword, $driver['id']]);
    }
}

if ($driver && $passwordValid) {
    // Update status to available
    $update = $pdo->prepare("UPDATE drivers SET isAvailable = 1 WHERE id = ?");
    $update->execute([$driver['id']]);
    
    // Fix types for frontend
    $driver['isAvailable'] = true;
    $driver['location'] = ['lat' => (float)$driver['lat'], 'lng' => (float)$driver['lng']];
    
    echo json_encode(['success' => true, 'driver' => $driver]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
}
?>
