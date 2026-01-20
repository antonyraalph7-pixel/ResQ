# ResQ - Emergency Rescue Application

A full-stack web application for emergency rescue services that connects citizens in need with available drivers (ambulance/van). Built with React, TypeScript, PHP, and MySQL.

![ResQ Application](https://img.shields.io/badge/Status-Production%20Ready-green)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)
![PHP](https://img.shields.io/badge/PHP-7.4+-purple)
![MySQL](https://img.shields.io/badge/MySQL-5.7+-orange)

## 🚀 Features

### For Citizens
- **Emergency Request Creation**: Create rescue requests with GPS location
- **Real-time Tracking**: Track request status and driver location
- **Map Integration**: Interactive maps using Leaflet
- **Offline Mode**: Works even when backend is offline (demo mode)
- **PWA Support**: Installable as a Progressive Web App

### For Drivers
- **Driver Registration & Login**: Secure authentication system
- **Request Management**: View and accept pending rescue requests
- **Availability Toggle**: Mark yourself as available/unavailable
- **Location Tracking**: Update and track driver location
- **Request History**: View completed requests

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Polling mechanism for status updates
- **Connection Monitoring**: Automatic backend connection checking
- **Error Handling**: Graceful error handling with user-friendly messages
- **Security**: CORS configuration and secure authentication

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **PHP** (v7.4 or higher)
- **MySQL** (v5.7 or higher)
- **Apache/Nginx** web server (or use PHP built-in server)

## 🛠️ Installation & Setup

### 1. Clone or Extract the Project

```bash
# If using git
git clone <repository-url>
cd "Project resq"

# Or extract the zip file and navigate to the directory
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Database Setup

1. Create a MySQL database:
```sql
CREATE DATABASE resq_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Import the database schema:
```bash
# Using MySQL command line
mysql -u your_username -p resq_db < production_backend/database.sql

# Or import through phpMyAdmin by copying the contents of database.sql
```

### 4. Configure Backend Database

Edit `production_backend/db.php` and update the database credentials:

```php
$host = 'localhost';        // Your database host
$db   = 'resq_db';          // Your database name
$user = 'your_username';    // Your database username
$pass = 'your_password';    // Your database password
```

### 5. Configure Firebase + Google Maps

This version uses **Firebase Realtime Database + Firebase Auth + Firebase Cloud Messaging (FCM)** and **Google Maps (Directions/ETA)**.

1. Copy `env.example` → `.env` and fill in your keys:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_VAPID_KEY=...
VITE_GOOGLE_MAPS_API_KEY=...
```

2. In Firebase Console enable:
- **Authentication** → Email/Password
- **Realtime Database** (test mode for development)
- **Cloud Messaging** → Web Push certificates (for `VITE_FIREBASE_VAPID_KEY`)

### 6. Start the Frontend Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
Project resq/
├── public/                 # Static assets
├── src/                    # React application source
│   ├── api/               # API client configuration
│   ├── components/        # Reusable React components
│   │   ├── ConnectionStatus.tsx
│   │   ├── InstallPrompt.tsx
│   │   ├── Layout.tsx
│   │   └── MapComponent.tsx
│   ├── context/           # React Context (state management)
│   │   └── EmergencyContext.tsx
│   ├── lib/               # Utility functions
│   ├── pages/             # Page components
│   │   ├── CitizenHome.tsx
│   │   ├── DriverHome.tsx
│   │   ├── DriverLogin.tsx
│   │   ├── DriverRegister.tsx
│   │   └── Landing.tsx
│   ├── types/             # TypeScript type definitions
│   ├── App.tsx            # Main App component
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles
├── production_backend/     # PHP backend API
│   ├── accept_request.php # Accept rescue request endpoint
│   ├── check_status.php   # Check request status endpoint
│   ├── cors.php           # CORS configuration
│   ├── create_request.php # Create rescue request endpoint
│   ├── database.sql       # Database schema
│   ├── db.php             # Database connection
│   ├── get_requests.php   # Get pending requests (new)
│   ├── login_driver.php   # Driver login endpoint
│   ├── register_driver.php # Driver registration endpoint
│   └── update_location.php # Update driver location (new)
├── dist/                  # Production build output
├── .env.example           # Environment variables template
├── package.json           # Node.js dependencies
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── README.md              # This file
```

## 🔌 API Endpoints

### Base URL
- Development: `http://localhost:8000` or `http://localhost/production_backend`
- Production: Update in `.env` or `src/api/client.ts`

### Endpoints

#### 1. Health Check
```
GET /check_status.php?type=ping
Response: { "success": true, "message": "Pong" }
```

#### 2. Create Rescue Request
```
POST /create_request.php
Body: {
  "name": "John Doe",
  "phone": "1234567890",
  "lat": 40.7128,
  "lng": -74.0060
}
Response: {
  "success": true,
  "request": {
    "id": "req_xxx",
    "status": "pending",
    "location": { "lat": 40.7128, "lng": -74.0060 }
  }
}
```

#### 3. Check Request Status (Citizen)
```
GET /check_status.php?type=citizen&id=req_xxx
Response: {
  "success": true,
  "data": {
    "id": "req_xxx",
    "status": "accepted",
    "driver_id": "d_xxx",
    "driver_name": "Driver Name"
  }
}
```

#### 4. Get Pending Requests (Driver)
```
GET /get_requests.php
Response: {
  "success": true,
  "requests": [
    {
      "id": "req_xxx",
      "citizen_name": "John Doe",
      "citizen_phone": "1234567890",
      "lat": 40.7128,
      "lng": -74.0060,
      "status": "pending",
      "created_at": "2024-01-01 12:00:00"
    }
  ]
}
```

#### 5. Accept Request
```
POST /accept_request.php
Body: {
  "request_id": "req_xxx",
  "driver_id": "d_xxx"
}
Response: { "success": true }
```

#### 6. Register Driver
```
POST /register_driver.php
Body: {
  "name": "Driver Name",
  "email": "driver@example.com",
  "phone": "1234567890",
  "password": "password123",
  "vehicleNumber": "ABC-123",
  "vehicleType": "ambulance"
}
Response: { "success": true }
```

#### 7. Login Driver
```
POST /login_driver.php
Body: {
  "email": "driver@example.com",
  "password": "password123"
}
Response: {
  "success": true,
  "driver": {
    "id": "d_xxx",
    "name": "Driver Name",
    "email": "driver@example.com",
    "phone": "1234567890",
    "vehicleNumber": "ABC-123",
    "vehicleType": "ambulance",
    "isAvailable": true,
    "location": { "lat": 40.7128, "lng": -74.0060 }
  }
}
```

#### 8. Update Driver Location
```
POST /update_location.php
Body: {
  "driver_id": "d_xxx",
  "lat": 40.7128,
  "lng": -74.0060
}
Response: { "success": true }
```

## 🚢 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the production version:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting provider

3. Set environment variables:
```
VITE_API_URL=https://your-backend-url.com
```

### Backend Deployment

1. Upload `production_backend` folder to your web server
2. Update `db.php` with production database credentials
3. Ensure PHP and MySQL are installed on the server
4. Set proper file permissions (755 for directories, 644 for files)

### Database Deployment

1. Export your local database
2. Import to production MySQL server
3. Update credentials in `db.php`

## 🔒 Security Considerations

### Current Implementation
- Basic password storage (not hashed in current version)
- CORS enabled for all origins (development mode)

### Production Recommendations
1. **Password Hashing**: Use `password_hash()` and `password_verify()` in PHP
2. **HTTPS**: Always use HTTPS in production
3. **CORS**: Restrict CORS to specific origins
4. **SQL Injection**: Already using prepared statements (good!)
5. **Rate Limiting**: Implement rate limiting on API endpoints
6. **Input Validation**: Add comprehensive input validation
7. **Error Messages**: Don't expose sensitive error messages to clients

## 🧪 Testing

### Manual Testing Checklist

#### Citizen Flow
- [ ] Create emergency request
- [ ] Track request status
- [ ] View driver location on map
- [ ] Cancel request

#### Driver Flow
- [ ] Register new driver account
- [ ] Login with credentials
- [ ] View pending requests
- [ ] Accept request
- [ ] Update location
- [ ] Toggle availability
- [ ] Complete request

#### Edge Cases
- [ ] Test with backend offline
- [ ] Test with slow network
- [ ] Test with invalid credentials
- [ ] Test with empty request list

## 🐛 Troubleshooting

### Frontend Issues

**Problem**: API calls failing
- **Solution**: Check `VITE_API_URL` in `.env` or `src/api/client.ts`
- **Solution**: Verify backend is running and accessible
- **Solution**: Check browser console for CORS errors

**Problem**: Map not loading
- **Solution**: Ensure internet connection for Leaflet tiles
- **Solution**: Check browser console for errors

### Backend Issues

**Problem**: Database connection failed
- **Solution**: Verify credentials in `production_backend/db.php`
- **Solution**: Check if MySQL service is running
- **Solution**: Verify database exists

**Problem**: CORS errors
- **Solution**: Check `cors.php` configuration
- **Solution**: Verify frontend URL matches allowed origins

## 📝 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Maps**: Leaflet, React Leaflet
- **Backend**: PHP 7.4+, MySQL
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **PWA**: Vite PWA Plugin

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👥 Authors

- **Project ResQ Team**

## 🙏 Acknowledgments

- Leaflet for map functionality
- React team for the amazing framework
- Vite for the fast build tool

## 📞 Support

For support, email support@resqapp.com or open an issue in the repository.

---

**Made with ❤️ for emergency services**
