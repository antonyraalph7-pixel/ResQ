<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    echo json_encode(['success' => false, 'message' => 'No data received']);
    exit;
}

$driverId = $input['driver_id'] ?? '';
$lat = $input['lat'] ?? null;
$lng = $input['lng'] ?? null;

if (!$driverId || $lat === null || $lng === null) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE drivers SET lat = ?, lng = ? WHERE id = ?");
    $stmt->execute([$lat, $lng, $driverId]);

    echo json_encode(['success' => true]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
