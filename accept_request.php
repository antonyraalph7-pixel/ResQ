<?php
require_once 'db.php';

$input = json_decode(file_get_contents('php://input'), true);
$reqId = $input['request_id'] ?? '';
$driverId = $input['driver_id'] ?? '';

if (empty($reqId) || empty($driverId)) {
    echo json_encode(['success' => false, 'message' => 'Request ID and Driver ID are required']);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE requests SET status = 'accepted', driver_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
    $stmt->execute([$driverId, $reqId]);

    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Request not found or already processed']);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
