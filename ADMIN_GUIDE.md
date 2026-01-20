# ResQ Admin Guide

Complete guide for accessing and viewing collected data from the public.

## Admin Dashboard Overview

The Admin Dashboard allows you to:
- ✅ View all emergency requests from the public
- ✅ View all registered drivers
- ✅ See real-time statistics and analytics
- ✅ Filter and search requests by status
- ✅ Monitor system performance

## Accessing Admin Dashboard

### Step 1: Login

1. **Navigate to Admin Login:**
   - URL: `https://yourdomain.com/admin/login`
   - Or: `http://localhost:5173/admin/login` (development)

2. **Default Credentials:**
   ```
   Username: admin
   Password: admin123
   ```
   
   **⚠️ IMPORTANT: Change this password immediately after first login!**

### Step 2: Access Dashboard

After login, you'll be redirected to:
- URL: `https://yourdomain.com/admin`

## Viewing Collected Data

### 1. Emergency Requests

The dashboard displays all emergency requests collected from the public:

- **Request Details:**
  - Citizen name and phone number
  - GPS coordinates (latitude/longitude)
  - Request status (pending, accepted, completed, cancelled)
  - Driver assignment (if accepted)
  - Timestamp

- **Filtering:**
  - Filter by status: All, Pending, Accepted, Completed, Cancelled
  - Click on any request to view details and location on map

- **Real-time Updates:**
  - Data refreshes automatically every 30 seconds
  - Manual refresh button available

### 2. Drivers

View all registered drivers:

- **Driver Information:**
  - Name, email, phone
  - Vehicle number and type
  - Online/Offline status
  - Registration date

### 3. Statistics

Real-time statistics displayed:

- **Overview Cards:**
  - Total Requests
  - Today's Requests
  - Active Drivers / Total Drivers
  - Average Response Time

- **Detailed Analytics:**
  - Requests by status
  - Requests per day (last 7 days)
  - Top performing drivers
  - Response time metrics

## Database Access

### Option 1: Using Admin Dashboard (Recommended)

Access all data through the web interface:
- No SQL knowledge required
- Visual interface
- Real-time updates
- Easy filtering and searching

### Option 2: Direct Database Access

If you need direct database access:

#### Using phpMyAdmin

1. **Login to hosting control panel**
2. **Open phpMyAdmin**
3. **Select your database** (`resq_db` or your database name)
4. **View Tables:**
   - `requests` - All emergency requests
   - `drivers` - All registered drivers
   - `admins` - Admin users

#### Useful SQL Queries

```sql
-- View all requests
SELECT * FROM requests ORDER BY created_at DESC;

-- View requests today
SELECT * FROM requests WHERE DATE(created_at) = CURDATE();

-- View pending requests
SELECT * FROM requests WHERE status = 'pending';

-- View completed requests this month
SELECT * FROM requests 
WHERE status = 'completed' 
AND MONTH(created_at) = MONTH(NOW())
AND YEAR(created_at) = YEAR(NOW());

-- Count requests by status
SELECT status, COUNT(*) as count 
FROM requests 
GROUP BY status;

-- View requests with driver information
SELECT r.*, d.name as driver_name, d.phone as driver_phone
FROM requests r
LEFT JOIN drivers d ON r.driver_id = d.id
ORDER BY r.created_at DESC;

-- Average response time
SELECT AVG(TIMESTAMPDIFF(MINUTE, created_at, completed_at)) as avg_minutes
FROM requests
WHERE status = 'completed' AND completed_at IS NOT NULL;

-- Most active drivers
SELECT d.name, COUNT(r.id) as request_count
FROM drivers d
LEFT JOIN requests r ON d.id = r.driver_id AND r.status = 'completed'
GROUP BY d.id
ORDER BY request_count DESC
LIMIT 10;
```

## API Endpoints for Data Access

You can also access data via API endpoints:

### Get All Requests

```bash
GET https://yourdomain.com/production_backend/get_all_requests.php

# With filters:
GET https://yourdomain.com/production_backend/get_all_requests.php?status=pending
GET https://yourdomain.com/production_backend/get_all_requests.php?start_date=2024-01-01&end_date=2024-01-31
```

### Get All Drivers

```bash
GET https://yourdomain.com/production_backend/get_all_drivers.php
```

### Get Statistics

```bash
GET https://yourdomain.com/production_backend/get_statistics.php
```

## Changing Admin Password

### Method 1: Using PHP (Recommended)

Create a temporary PHP file:

```php
<?php
require_once 'db.php';

$newPassword = 'your_new_secure_password';
$hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("UPDATE admins SET password = ? WHERE username = 'admin'");
$stmt->execute([$hashedPassword]);

echo "Password updated successfully!";
?>
```

Run this file once, then delete it.

### Method 2: Using SQL

1. Generate password hash using PHP:
```php
<?php
echo password_hash('your_new_password', PASSWORD_DEFAULT);
?>
```

2. Update in database:
```sql
UPDATE admins 
SET password = '$2y$10$generated_hash_here' 
WHERE username = 'admin';
```

## Exporting Data

### Export via SQL

```sql
-- Export all requests to CSV (if phpMyAdmin supports it)
SELECT * FROM requests INTO OUTFILE '/tmp/requests.csv'
FIELDS TERMINATED BY ',' ENCLOSED BY '"'
LINES TERMINATED BY '\n';
```

### Export via API

You can create an export script or use the API endpoints to fetch data and export to CSV/JSON.

## Monitoring & Alerts

### Regular Checks

1. **Daily:** Check today's requests count
2. **Weekly:** Review weekly statistics
3. **Monthly:** Analyze monthly trends

### Key Metrics to Monitor

- **Request Volume:** Daily/weekly/monthly counts
- **Response Time:** Average time to complete requests
- **Driver Availability:** Active vs. total drivers
- **Status Distribution:** Pending vs. completed ratio

## Security Best Practices

1. **Change Default Password:** Immediately after setup
2. **Use Strong Passwords:** At least 12 characters, mix of letters, numbers, symbols
3. **Limit Admin Access:** Only give admin access to trusted users
4. **Regular Backups:** Backup database regularly
5. **Monitor Access:** Check admin login logs if available

## Troubleshooting

### Can't Login to Admin

- **Check credentials:** Verify username/password
- **Reset password:** Use password reset method above
- **Check database:** Verify admin account exists

### Data Not Showing

- **Check backend connection:** Verify backend is running
- **Check API URL:** Ensure frontend is pointing to correct backend
- **Check database:** Verify data exists in database

### Statistics Not Updating

- **Manual refresh:** Click refresh button
- **Check backend:** Verify `get_statistics.php` is accessible
- **Check database:** Verify tables have data

## Support

For issues:
1. Check error messages in browser console (F12)
2. Verify backend is accessible
3. Check database connection
4. Review deployment guide

---

**You're all set! Start collecting and viewing emergency requests from the public.** 🚑
