<?php
require_once 'db.php';

$id = $_GET['id'] ?? '';

if (empty($id)) {
    echo json_encode(['success' => false, 'message' => 'ID is required']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT r.*, d.name as driver_name, d.phone as driver_phone, d.vehicleNumber, d.vehicleType, d.lat as driver_lat, d.lng as driver_lng 
                          FROM requests r 
                          LEFT JOIN drivers d ON r.driver_id = d.id 
                          WHERE r.id = ?");
    $stmt->execute([$id]);
    $request = $stmt->fetch();

    if ($request) {
        $formattedRequest = [
            'id' => $request['id'],
            'citizenName' => $request['citizen_name'],
            'citizenPhone' => $request['citizen_phone'],
            'lat' => (float) $request['lat'],
            'lng' => (float) $request['lng'],
            'status' => $request['status'],
            'driverId' => $request['driver_id'],
            'driverName' => $request['driver_name'],
            'driverPhone' => $request['driver_phone'],
            'driverVehicleNumber' => $request['vehicleNumber'] ?? null,
            'driverVehicleType' => $request['vehicleType'] ?? null,
            'driverLocation' => $request['driver_lat'] ? [
                'lat' => (float) $request['driver_lat'],
                'lng' => (float) $request['driver_lng']
            ] : null,
            'timestamp' => strtotime($request['created_at']) * 1000, // JS expects ms
            'location' => [
                'lat' => (float) $request['lat'],
                'lng' => (float) $request['lng']
            ]
        ];

        echo json_encode([
            'success' => true,
            'request' => $formattedRequest
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Request not found']);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>