# ResQ Setup Guide

Step-by-step guide to set up and run the ResQ Emergency Rescue Application.

## Quick Start

### Prerequisites Check

Before starting, ensure you have:
- [ ] Node.js (v18 or higher) - [Download](https://nodejs.org/)
- [ ] npm (v9 or higher) - Comes with Node.js
- [ ] PHP (v7.4 or higher) - [Download](https://www.php.net/downloads)
- [ ] MySQL (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/)
- [ ] Text Editor (VS Code recommended)

Verify installations:
```bash
node --version
npm --version
php --version
mysql --version
```

## Step-by-Step Setup

### Step 1: Install Frontend Dependencies

Open terminal in the project root directory and run:

```bash
npm install
```

This will install all required Node.js packages. Wait for completion.

**Expected Output**: `added X packages, and audited X packages in Xs`

### Step 2: Set Up Database

#### Option A: Using Command Line

1. Open MySQL command line or MySQL Workbench
2. Create the database:
```sql
CREATE DATABASE resq_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Import the schema:
```bash
# On Windows (Command Prompt)
mysql -u root -p resq_db < production_backend\database.sql

# On Windows (PowerShell)
Get-Content production_backend\database.sql | mysql -u root -p resq_db

# On Mac/Linux
mysql -u root -p resq_db < production_backend/database.sql
```

#### Option B: Using phpMyAdmin

1. Open phpMyAdmin in your browser (usually `http://localhost/phpmyadmin`)
2. Click "New" to create a database
3. Name it `resq_db`
4. Select the database
5. Click "Import" tab
6. Choose file: `production_backend/database.sql`
7. Click "Go"

### Step 3: Configure Database Connection

1. Open `production_backend/db.php` in a text editor
2. Update the following variables:

```php
$host = 'localhost';        // Usually 'localhost'
$db   = 'resq_db';          // Your database name
$user = 'root';             // Your MySQL username (default: 'root')
$pass = '';                 // Your MySQL password (default: empty)
```

**Common Configurations**:
- **XAMPP**: `$user = 'root'`, `$pass = ''`
- **WAMP**: `$user = 'root'`, `$pass = ''`
- **MAMP**: `$user = 'root'`, `$pass = 'root'`
- **Custom**: Use your MySQL credentials

### Step 4: Configure API URL

#### Option A: Using Environment Variable (Recommended)

1. Create a `.env` file in the project root directory
2. Add the following:

```env
VITE_API_URL=http://localhost/production_backend
```

For PHP built-in server:
```env
VITE_API_URL=http://localhost:8000
```

For custom port:
```env
VITE_API_URL=http://localhost:8080/production_backend
```

#### Option B: Direct Configuration

1. Open `src/api/client.ts`
2. Update the base URL:
```typescript
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost/production_backend';
```

### Step 5: Start Backend Server

Choose one of the following options:

#### Option A: PHP Built-in Server (Development - Easiest)

1. Open terminal in the `production_backend` directory:
```bash
cd production_backend
php -S localhost:8000
```

2. Server will start on `http://localhost:8000`
3. Keep this terminal window open

#### Option B: XAMPP/WAMP/MAMP (Production-like)

1. Copy the `production_backend` folder to your web server directory:
   - **XAMPP**: `C:\xampp\htdocs\production_backend`
   - **WAMP**: `C:\wamp64\www\production_backend`
   - **MAMP**: `/Applications/MAMP/htdocs/production_backend`

2. Start Apache server from XAMPP/WAMP/MAMP control panel

3. Access at: `http://localhost/production_backend`

4. Test by visiting: `http://localhost/production_backend/check_status.php?type=ping`
   - Should return: `{"success":true,"message":"Pong"}`

#### Option C: Nginx/Apache (Production)

1. Configure virtual host pointing to `production_backend` directory
2. Ensure PHP and MySQL extensions are enabled
3. Access via your configured domain

### Step 6: Start Frontend Development Server

1. Open a **new terminal** in the project root directory
2. Run:

```bash
npm run dev
```

3. Wait for the server to start
4. You should see:
```
VITE vX.X.X  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: http://YOUR_IP:5173/
```

### Step 7: Open Application

1. Open your browser
2. Navigate to: `http://localhost:5173`
3. You should see the ResQ landing page

## Testing the Setup

### Test 1: Backend Connection

1. Open the app in browser
2. Look for the connection status indicator (usually top-right)
3. Should show "Connected" if backend is running

### Test 2: Create Test Driver

1. Click "Driver" or navigate to `/driver/register`
2. Fill in the registration form:
   - Name: Test Driver
   - Email: driver@test.com
   - Phone: 1234567890
   - Password: test123
   - Vehicle Number: TEST-001
   - Vehicle Type: Ambulance
3. Click "Register"
4. Should redirect to driver dashboard

### Test 3: Create Test Request

1. Navigate to `/citizen` or click "Citizen"
2. Fill in your name and phone
3. Allow location access (or manually select location on map)
4. Click "Request Emergency"
5. Should see request status

### Test 4: Accept Request (Driver)

1. Log in as a driver
2. If a request exists, you should see it in the dashboard
3. Click "Accept Request"
4. Should see active mission view

## Troubleshooting

### Problem: npm install fails

**Solution**:
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Problem: Cannot connect to database

**Solutions**:
1. Verify MySQL is running (check services/system tray)
2. Check credentials in `production_backend/db.php`
3. Test connection:
```php
<?php
try {
    $pdo = new PDO("mysql:host=localhost", "root", "");
    echo "Connected successfully";
} catch(PDOException $e) {
    echo "Connection failed: " . $e->getMessage();
}
?>
```

### Problem: CORS errors in browser

**Solutions**:
1. Verify backend URL in `.env` matches actual backend URL
2. Check `production_backend/cors.php` exists
3. Ensure backend server is running

### Problem: Port already in use

**Solutions**:
1. Change port in `vite.config.ts`:
```typescript
server: {
  port: 3000,  // Change to different port
}
```

2. Or kill process using the port:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill
```

### Problem: API calls returning 404

**Solutions**:
1. Verify backend server is running
2. Check backend URL in `.env` is correct
3. Test backend endpoint directly in browser:
   - `http://localhost:8000/check_status.php?type=ping`

### Problem: Database import fails

**Solutions**:
1. Check SQL file syntax
2. Ensure database exists before importing
3. Verify MySQL user has CREATE/INSERT permissions

## Development Workflow

### Making Changes

1. **Frontend Changes**: Edit files in `src/` directory
   - Changes hot-reload automatically (no restart needed)

2. **Backend Changes**: Edit files in `production_backend/`
   - Restart PHP server if needed

3. **Database Changes**: 
   - Edit `production_backend/database.sql`
   - Re-import or run ALTER statements manually

### Debugging

1. **Frontend**: Use browser DevTools (F12)
   - Console tab for errors
   - Network tab for API calls

2. **Backend**: Check PHP error logs
   - XAMPP: `C:\xampp\php\logs\php_error_log`
   - Enable error display: `ini_set('display_errors', 1);`

### Testing Different Environments

**Local Development**:
```env
VITE_API_URL=http://localhost:8000
```

**XAMPP/WAMP**:
```env
VITE_API_URL=http://localhost/production_backend
```

**Production**:
```env
VITE_API_URL=https://your-domain.com/api
```

## Production Deployment

See [README.md](README.md#deployment) for production deployment instructions.

## Next Steps

After setup:
1. Review [README.md](README.md) for feature overview
2. Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
3. Explore [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for codebase overview
4. Start building features!

## Getting Help

If you encounter issues:
1. Check this troubleshooting section
2. Review error messages carefully
3. Check browser console and PHP error logs
4. Verify all prerequisites are installed correctly
5. Ensure all configuration files are correct

---

**Happy Coding! 🚑**
