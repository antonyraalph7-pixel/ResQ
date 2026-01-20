<?php
require_once 'db.php';

try {
    $stmt = $pdo->prepare("SELECT id, name, email, phone, vehicleNumber, vehicleType, isAvailable, lat, lng, created_at, updated_at 
                           FROM drivers 
                           ORDER BY created_at DESC");
    $stmt->execute();
    $drivers = $stmt->fetchAll();

    // Format the response
    $formattedDrivers = array_map(function($driver) {
        return [
            'id' => $driver['id'],
            'name' => $driver['name'],
            'email' => $driver['email'],
            'phone' => $driver['phone'],
            'vehicleNumber' => $driver['vehicleNumber'],
            'vehicleType' => $driver['vehicleType'],
            'isAvailable' => (bool)$driver['isAvailable'],
            'lat' => (float)$driver['lat'],
            'lng' => (float)$driver['lng'],
            'location' => [
                'lat' => (float)$driver['lat'],
                'lng' => (float)$driver['lng']
            ],
            'created_at' => $driver['created_at'],
            'updated_at' => $driver['updated_at']
        ];
    }, $drivers);

    echo json_encode([
        'success' => true,
        'drivers' => $formattedDrivers,
        'total' => count($formattedDrivers)
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
