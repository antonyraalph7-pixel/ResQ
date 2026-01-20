<?php
require_once 'db.php';

// Admin-only endpoint to update request status

$input = json_decode(file_get_contents('php://input'), true);
$requestId = $input['request_id'] ?? '';
$status = $input['status'] ?? '';

if (empty($requestId) || empty($status)) {
    echo json_encode(['success' => false, 'message' => 'Request ID and status are required']);
    exit;
}

$allowedStatuses = ['pending', 'accepted', 'completed', 'cancelled'];
if (!in_array($status, $allowedStatuses)) {
    echo json_encode(['success' => false, 'message' => 'Invalid status']);
    exit;
}

try {
    if ($status === 'completed') {
        $stmt = $pdo->prepare("UPDATE requests SET status = ?, completed_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
    } else {
        $stmt = $pdo->prepare("UPDATE requests SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
    }
    
    $stmt->execute([$status, $requestId]);

    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true, 'message' => 'Request status updated']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Request not found']);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
