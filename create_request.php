<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    echo json_encode(['success' => false, 'message' => 'No data received']);
    exit;
}

$id = uniqid('req_');
$name = $input['name'] ?? 'Unknown';
$phone = $input['phone'] ?? 'Unknown';
$lat = $input['lat'];
$lng = $input['lng'];

try {
    $address = $input['address'] ?? null;
    $stmt = $pdo->prepare("INSERT INTO requests (id, citizen_name, citizen_phone, lat, lng, address, status) VALUES (?, ?, ?, ?, ?, ?, 'pending')");
    $stmt->execute([$id, $name, $phone, $lat, $lng, $address]);

    echo json_encode([
        'success' => true,
        'request' => [
            'id' => $id,
            'status' => 'pending',
            'location' => ['lat' => $lat, 'lng' => $lng]
        ]
    ]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
