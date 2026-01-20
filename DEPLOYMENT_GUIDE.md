# ResQ Online Deployment Guide

Complete guide to host ResQ Emergency Rescue Application online and collect data from the public.

## Overview

This guide will help you:
1. ✅ Host the application online (publicly accessible)
2. ✅ Configure database for production
3. ✅ Collect emergency requests from the public
4. ✅ View collected data in admin dashboard

## Prerequisites

- Domain name (or subdomain)
- Web hosting with PHP 7.4+ and MySQL 5.7+
- FTP/SSH access to your hosting
- Basic knowledge of file upload and database setup

## Step-by-Step Deployment

### Step 1: Choose Hosting Provider

**Recommended Hosting Providers:**

1. **Free Options:**
   - **InfinityFree** - Free PHP/MySQL hosting (already configured in your project)
   - **000webhost** - Free hosting with PHP/MySQL
   - **GitHub Pages** - Only for frontend (static)

2. **Paid Options:**
   - **Shared Hosting** - cPanel hosting (Bluehost, SiteGround, etc.)
   - **VPS** - DigitalOcean, Linode, AWS
   - **Cloud Hosting** - Heroku, Vercel (frontend) + Backend separately

### Step 2: Prepare Files for Upload

#### Frontend Build

1. **Build the React app:**
```bash
npm run build
```

2. This creates a `dist/` folder with production-ready files.

#### Backend Files

The `production_backend/` folder contains all PHP files needed.

### Step 3: Database Setup on Hosting

#### Option A: Using phpMyAdmin (Most Common)

1. **Login to your hosting control panel (cPanel, etc.)**
2. **Open phpMyAdmin**
3. **Create a new database:**
   - Click "New" or "Create Database"
   - Name it: `resq_db` (or your preferred name)
   - Note the database name

4. **Import the schema:**
   - Select your database
   - Click "Import" tab
   - Choose file: `production_backend/database.sql`
   - Click "Go"

5. **Verify tables are created:**
   - You should see: `drivers`, `requests`, `admins` tables

#### Option B: Using MySQL Command Line

```sql
CREATE DATABASE resq_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE resq_db;
SOURCE production_backend/database.sql;
```

### Step 4: Configure Database Connection

1. **Get your database credentials from hosting:**
   - Database Host (usually `localhost`)
   - Database Name
   - Database Username
   - Database Password

2. **Edit `production_backend/db.php`:**
```php
$host = 'localhost';              // Your database host
$db   = 'your_db_name';           // Your database name
$user = 'your_db_username';       // Your database username
$pass = 'your_db_password';       // Your database password
```

**Common Examples:**
- **InfinityFree**: 
  ```php
  $host = 'sql100.infinityfree.com';
  $db = 'if0_xxxxx_resq';  // Check in phpMyAdmin
  $user = 'if0_xxxxx';
  $pass = 'your_password';
  ```

- **cPanel Hosting**:
  ```php
  $host = 'localhost';
  $db = 'username_resq';
  $user = 'username_dbuser';
  $pass = 'your_password';
  ```

### Step 5: Upload Files

#### Upload Backend (PHP Files)

1. **Upload entire `production_backend/` folder** to your web server:
   - Via FTP: Upload to `public_html/` or `www/` or `htdocs/`
   - Via cPanel File Manager: Upload to root directory

2. **Final structure should be:**
   ```
   public_html/
   ├── production_backend/
   │   ├── db.php
   │   ├── cors.php
   │   ├── create_request.php
   │   └── [all other PHP files]
   ```

3. **Test backend:**
   - Visit: `https://yourdomain.com/production_backend/check_status.php?type=ping`
   - Should return: `{"success":true,"message":"Pong"}`

#### Upload Frontend

**Option 1: Upload Build Files (Recommended)**

1. **Build the app:**
```bash
npm run build
```

2. **Upload entire `dist/` folder contents** to your web server:
   - Extract all files from `dist/` to your web root
   - Or upload to a subfolder like `public_html/app/`

3. **Update API URL:**
   - Edit `dist/index.html` or configure via environment variable
   - Update all references to API URL

**Option 2: Separate Frontend Hosting (Better Performance)**

1. **Deploy frontend to:**
   - **Vercel** (Recommended)
   - **Netlify**
   - **GitHub Pages**

2. **Set environment variable:**
   ```
   VITE_API_URL=https://yourdomain.com/production_backend
   ```

3. **Build and deploy:**
```bash
npm run build
# Upload dist/ to your static hosting
```

### Step 6: Configure CORS (Important!)

1. **If frontend and backend are on different domains:**
   - Edit `production_backend/cors.php`
   - Update allowed origins:
   ```php
   header("Access-Control-Allow-Origin: https://your-frontend-domain.com");
   ```

2. **For production, restrict CORS:**
```php
$allowedOrigins = [
    'https://yourdomain.com',
    'https://www.yourdomain.com',
    'https://app.yourdomain.com'
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins)) {
    header("Access-Control-Allow-Origin: $origin");
}
```

### Step 7: Update Frontend API URL

**If using environment variable:**

1. **Create `.env.production` in project root:**
```env
VITE_API_URL=https://yourdomain.com/production_backend
```

2. **Rebuild:**
```bash
npm run build
```

**Or manually update `src/api/client.ts`:**
```typescript
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://yourdomain.com/production_backend';
```

3. **Rebuild and re-upload.**

### Step 8: Set Up Admin Account

1. **Access admin login:**
   - Visit: `https://yourdomain.com/admin/login`

2. **Default credentials:**
   - Username: `admin`
   - Password: `admin123`

3. **⚠️ CHANGE PASSWORD IMMEDIATELY!**

4. **To change password manually in database:**
```sql
-- Generate new password hash (use password_hash('newpassword', PASSWORD_DEFAULT) in PHP)
UPDATE admins SET password = '$2y$10$NEW_HASHED_PASSWORD' WHERE username = 'admin';
```

### Step 9: Test the Deployment

#### Test Public Access

1. **Test citizen request:**
   - Visit: `https://yourdomain.com/citizen`
   - Create a test request
   - Verify it appears in database

2. **Test driver registration:**
   - Visit: `https://yourdomain.com/driver/register`
   - Register a test driver
   - Verify in database

#### Test Admin Dashboard

1. **Login to admin:**
   - Visit: `https://yourdomain.com/admin/login`
   - Login with admin credentials
   - View all requests and drivers

2. **Verify data collection:**
   - Check `requests` table in phpMyAdmin
   - Verify data is being stored correctly

## Database Access for Viewing Data

### Option 1: Using Admin Dashboard (Recommended)

1. **Login:** `https://yourdomain.com/admin/login`
2. **View all data** in the dashboard:
   - All emergency requests
   - All drivers
   - Statistics and analytics

### Option 2: Using phpMyAdmin

1. **Login to hosting control panel**
2. **Open phpMyAdmin**
3. **Select your database**
4. **View tables:**
   - `requests` - All public emergency requests
   - `drivers` - All registered drivers
   - `admins` - Admin users

5. **Run queries:**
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
AND MONTH(created_at) = MONTH(NOW());
```

### Option 3: Using API Endpoints

Access data via API:
```
GET https://yourdomain.com/production_backend/get_all_requests.php
GET https://yourdomain.com/production_backend/get_all_drivers.php
GET https://yourdomain.com/production_backend/get_statistics.php
```

## Security Checklist

### ✅ Essential Security Steps

1. **Change Default Admin Password**
   ```sql
   -- Use PHP to hash password, then update:
   UPDATE admins SET password = 'hashed_password' WHERE username = 'admin';
   ```

2. **Secure Database Connection**
   - Use strong database passwords
   - Don't commit `db.php` with real credentials to Git

3. **Enable HTTPS**
   - Get SSL certificate (Let's Encrypt is free)
   - Force HTTPS redirects

4. **Restrict CORS**
   - Update `cors.php` to allow only your frontend domain

5. **File Permissions**
   - Set proper file permissions (644 for files, 755 for directories)
   - Don't expose sensitive files

6. **Input Validation**
   - Already using prepared statements (SQL injection protected)
   - Consider adding more validation

## Hosting Provider Specific Guides

### InfinityFree (Already Partially Configured)

1. **Your `db.php` already has InfinityFree structure**
2. **Upload `production_backend/` to `htdocs/`**
3. **Create database in InfinityFree control panel**
4. **Update credentials in `db.php`**
5. **Access:** `https://yourusername.infinityfreeapp.com/production_backend/`

### Shared Hosting (cPanel)

1. **Upload via File Manager or FTP**
2. **Create database via MySQL Databases**
3. **Import SQL file via phpMyAdmin**
4. **Update `db.php` with cPanel database credentials**

### VPS/Cloud Hosting

1. **Install LAMP stack:**
```bash
sudo apt update
sudo apt install apache2 mysql-server php php-mysql
```

2. **Upload files to `/var/www/html/`**
3. **Configure Apache virtual host**
4. **Set up MySQL database**

## Monitoring & Maintenance

### Regular Tasks

1. **Check database regularly** for new requests
2. **Backup database** weekly:
   ```bash
   mysqldump -u username -p database_name > backup.sql
   ```
3. **Monitor error logs** in hosting control panel
4. **Update dependencies** regularly

### Viewing Collected Data

**Daily Reports:**
- Login to admin dashboard
- View today's statistics
- Export data if needed (can add export feature)

**Database Queries for Reports:**
```sql
-- Today's requests
SELECT COUNT(*) FROM requests WHERE DATE(created_at) = CURDATE();

-- This week's requests
SELECT COUNT(*) FROM requests 
WHERE WEEK(created_at) = WEEK(NOW());

-- Response time average
SELECT AVG(TIMESTAMPDIFF(MINUTE, created_at, completed_at)) 
FROM requests 
WHERE status = 'completed';
```

## Troubleshooting

### Problem: Database Connection Failed

**Solutions:**
1. Verify credentials in `db.php`
2. Check if database exists
3. Verify database user has proper permissions
4. Check hosting MySQL server status

### Problem: CORS Errors

**Solutions:**
1. Update `cors.php` with correct origin
2. Check if frontend and backend URLs match
3. Verify HTTPS is used on both

### Problem: API Returns 404

**Solutions:**
1. Verify PHP files are uploaded correctly
2. Check file paths
3. Test with direct URL access
4. Check `.htaccess` if using Apache

### Problem: Admin Can't Login

**Solutions:**
1. Verify admin account exists in database
2. Check password hash in database
3. Try resetting admin password

## Access URLs After Deployment

- **Public App:** `https://yourdomain.com`
- **Citizen Portal:** `https://yourdomain.com/citizen`
- **Driver Portal:** `https://yourdomain.com/driver`
- **Admin Dashboard:** `https://yourdomain.com/admin`
- **Admin Login:** `https://yourdomain.com/admin/login`
- **API Base:** `https://yourdomain.com/production_backend`

## Support

If you encounter issues:
1. Check error logs in hosting control panel
2. Verify all files uploaded correctly
3. Test database connection
4. Check browser console for frontend errors

---

**Your application is now live and collecting data from the public! 🚀**

**Access admin dashboard to view all collected emergency requests and driver information.**
