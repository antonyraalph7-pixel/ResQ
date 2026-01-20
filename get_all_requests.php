<?php
require_once 'db.php';

// Optional: Add admin authentication check here
// For now, allowing access but you should secure this endpoint

try {
    $status = $_GET['status'] ?? null;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 100;
    $offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;
    $startDate = $_GET['start_date'] ?? null;
    $endDate = $_GET['end_date'] ?? null;

    $query = "SELECT r.*, d.name as driver_name, d.phone as driver_phone, d.vehicleNumber, d.vehicleType 
              FROM requests r 
              LEFT JOIN drivers d ON r.driver_id = d.id 
              WHERE 1=1";

    $params = [];

    if ($status) {
        $query .= " AND r.status = ?";
        $params[] = $status;
    }

    if ($startDate) {
        $query .= " AND DATE(r.created_at) >= ?";
        $params[] = $startDate;
    }

    if ($endDate) {
        $query .= " AND DATE(r.created_at) <= ?";
        $params[] = $endDate;
    }

    $query .= " ORDER BY r.created_at DESC LIMIT ? OFFSET ?";
    $params[] = $limit;
    $params[] = $offset;

    $stmt = $pdo->prepare($query);
    $stmt->execute($params);
    $requests = $stmt->fetchAll();

    // Format the response
    $formattedRequests = array_map(function($req) {
        return [
            'id' => $req['id'],
            'citizen_name' => $req['citizen_name'],
            'citizen_phone' => $req['citizen_phone'],
            'lat' => (float)$req['lat'],
            'lng' => (float)$req['lng'],
            'address' => $req['address'],
            'status' => $req['status'],
            'driver_id' => $req['driver_id'],
            'driver_name' => $req['driver_name'],
            'driver_phone' => $req['driver_phone'],
            'vehicleNumber' => $req['vehicleNumber'],
            'vehicleType' => $req['vehicleType'],
            'notes' => $req['notes'],
            'created_at' => $req['created_at'],
            'updated_at' => $req['updated_at'],
            'completed_at' => $req['completed_at'],
            'location' => [
                'lat' => (float)$req['lat'],
                'lng' => (float)$req['lng']
            ]
        ];
    }, $requests);

    // Get total count for pagination
    $countQuery = "SELECT COUNT(*) as total FROM requests r WHERE 1=1";
    $countParams = [];

    if ($status) {
        $countQuery .= " AND r.status = ?";
        $countParams[] = $status;
    }

    if ($startDate) {
        $countQuery .= " AND DATE(r.created_at) >= ?";
        $countParams[] = $startDate;
    }

    if ($endDate) {
        $countQuery .= " AND DATE(r.created_at) <= ?";
        $countParams[] = $endDate;
    }

    $countStmt = $pdo->prepare($countQuery);
    $countStmt->execute($countParams);
    $total = $countStmt->fetch()['total'];

    echo json_encode([
        'success' => true,
        'requests' => $formattedRequests,
        'total' => (int)$total,
        'limit' => $limit,
        'offset' => $offset
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
