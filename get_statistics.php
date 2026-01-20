<?php
require_once 'db.php';

try {
    $stats = [];

    // Total Requests
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM requests");
    $stats['total_requests'] = (int)$stmt->fetch()['total'];

    // Requests by Status
    $stmt = $pdo->query("SELECT status, COUNT(*) as count FROM requests GROUP BY status");
    $statusCounts = $stmt->fetchAll();
    $stats['requests_by_status'] = [];
    foreach ($statusCounts as $row) {
        $stats['requests_by_status'][$row['status']] = (int)$row['count'];
    }

    // Today's Requests
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM requests WHERE DATE(created_at) = CURDATE()");
    $stats['today_requests'] = (int)$stmt->fetch()['total'];

    // This Week's Requests
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM requests WHERE WEEK(created_at) = WEEK(NOW()) AND YEAR(created_at) = YEAR(NOW())");
    $stats['week_requests'] = (int)$stmt->fetch()['total'];

    // This Month's Requests
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM requests WHERE MONTH(created_at) = MONTH(NOW()) AND YEAR(created_at) = YEAR(NOW())");
    $stats['month_requests'] = (int)$stmt->fetch()['total'];

    // Total Drivers
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM drivers");
    $stats['total_drivers'] = (int)$stmt->fetch()['total'];

    // Active Drivers
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM drivers WHERE isAvailable = 1");
    $stats['active_drivers'] = (int)$stmt->fetch()['total'];

    // Average Response Time (completed requests)
    $stmt = $pdo->query("SELECT AVG(TIMESTAMPDIFF(MINUTE, created_at, completed_at)) as avg_time 
                         FROM requests 
                         WHERE status = 'completed' AND completed_at IS NOT NULL");
    $avgTime = $stmt->fetch()['avg_time'];
    $stats['avg_response_time_minutes'] = $avgTime ? round((float)$avgTime, 2) : 0;

    // Requests per Day (Last 7 days)
    $stmt = $pdo->query("SELECT DATE(created_at) as date, COUNT(*) as count 
                         FROM requests 
                         WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
                         GROUP BY DATE(created_at)
                         ORDER BY date ASC");
    $stats['requests_per_day'] = $stmt->fetchAll();

    // Most Active Drivers
    $stmt = $pdo->query("SELECT d.name, d.vehicleNumber, COUNT(r.id) as request_count 
                         FROM drivers d 
                         LEFT JOIN requests r ON d.id = r.driver_id AND r.status = 'completed'
                         GROUP BY d.id 
                         ORDER BY request_count DESC 
                         LIMIT 5");
    $stats['top_drivers'] = $stmt->fetchAll();

    echo json_encode([
        'success' => true,
        'statistics' => $stats
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>
