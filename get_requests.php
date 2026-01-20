<?php
require_once 'db.php';

try {
    // Get all pending requests
    $stmt = $pdo->prepare("SELECT * FROM requests WHERE status = 'pending' ORDER BY created_at DESC");
    $stmt->execute();
    $requests = $stmt->fetchAll();

    // Format the response
    $formattedRequests = array_map(function($req) {
        return [
            'id' => $req['id'],
            'citizen_name' => $req['citizen_name'],
            'citizen_phone' => $req['citizen_phone'],
            'lat' => (float)$req['lat'],
            'lng' => (float)$req['lng'],
            'status' => $req['status'],
            'created_at' => $req['created_at'],
            'location' => [
                'lat' => (float)$req['lat'],
                'lng' => (float)$req['lng']
            ]
        ];
    }, $requests);

    echo json_encode([
        'success' => true,
        'requests' => $formattedRequests
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
