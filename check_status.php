<?php
require_once 'db.php';

$type = $_GET['type'] ?? '';

if ($type === 'ping') {
    echo json_encode(['success' => true, 'message' => 'Pong']);
    exit;
}

if ($type === 'citizen') {
    $id = $_GET['id'] ?? '';
    $stmt = $pdo->prepare("SELECT r.*, d.name as driver_name FROM requests r LEFT JOIN drivers d ON r.driver_id = d.id WHERE r.id = ?");
    $stmt->execute([$id]);
    $data = $stmt->fetch();
    echo json_encode(['success' => true, 'data' => $data]);
}
?>
