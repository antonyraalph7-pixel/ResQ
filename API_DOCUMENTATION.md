# ResQ API Documentation

Complete API documentation for the ResQ Emergency Rescue Application backend.

## Base URL

- **Development**: `http://localhost:8000` or `http://localhost/production_backend`
- **Production**: Update based on your hosting provider

## Authentication

Currently, authentication is handled via email/password for drivers. Passwords are hashed using PHP's `password_hash()` function.

## Request/Response Format

All requests should use `Content-Type: application/json` header. All responses are in JSON format.

## Endpoints

### 1. Health Check / Ping

Check if the backend server is running.

**Endpoint**: `GET /check_status.php?type=ping`

**Parameters**: None

**Response**:
```json
{
  "success": true,
  "message": "Pong"
}
```

**Error Response**:
```json
{
  "success": false,
  "message": "Error message"
}
```

---

### 2. Create Rescue Request

Create a new emergency rescue request from a citizen.

**Endpoint**: `POST /create_request.php`

**Request Body**:
```json
{
  "name": "John Doe",
  "phone": "1234567890",
  "lat": 40.7128,
  "lng": -74.0060
}
```

**Required Fields**:
- `name` (string): Citizen's name
- `phone` (string): Citizen's phone number
- `lat` (float): Latitude coordinate
- `lng` (float): Longitude coordinate

**Success Response** (200):
```json
{
  "success": true,
  "request": {
    "id": "req_67890abcdef",
    "status": "pending",
    "location": {
      "lat": 40.7128,
      "lng": -74.0060
    }
  }
}
```

**Error Response** (200):
```json
{
  "success": false,
  "message": "Error message"
}
```

---

### 3. Check Request Status (Citizen)

Get the current status of a rescue request (for citizens).

**Endpoint**: `GET /check_status.php?type=citizen&id={request_id}`

**Query Parameters**:
- `type` (required): Must be "citizen"
- `id` (required): Request ID

**Example**: `/check_status.php?type=citizen&id=req_67890abcdef`

**Success Response** (200):
```json
{
  "success": true,
  "data": {
    "id": "req_67890abcdef",
    "citizen_name": "John Doe",
    "citizen_phone": "1234567890",
    "lat": "40.7128",
    "lng": "-74.0060",
    "status": "accepted",
    "driver_id": "d_12345xyz",
    "driver_name": "Driver Name",
    "created_at": "2024-01-01 12:00:00"
  }
}
```

**Possible Status Values**:
- `pending`: Request created, waiting for driver
- `accepted`: Driver has accepted the request
- `completed`: Request completed
- `cancelled`: Request cancelled

---

### 4. Get Pending Requests (Driver)

Get all pending rescue requests (for drivers).

**Endpoint**: `GET /get_requests.php`

**Parameters**: None

**Success Response** (200):
```json
{
  "success": true,
  "requests": [
    {
      "id": "req_67890abcdef",
      "citizen_name": "John Doe",
      "citizen_phone": "1234567890",
      "lat": 40.7128,
      "lng": -74.0060,
      "status": "pending",
      "created_at": "2024-01-01 12:00:00",
      "location": {
        "lat": 40.7128,
        "lng": -74.0060
      }
    }
  ]
}
```

**Empty Response** (200):
```json
{
  "success": true,
  "requests": []
}
```

**Error Response** (200):
```json
{
  "success": false,
  "message": "Error message"
}
```

---

### 5. Accept Request

Accept a rescue request (driver action).

**Endpoint**: `POST /accept_request.php`

**Request Body**:
```json
{
  "request_id": "req_67890abcdef",
  "driver_id": "d_12345xyz"
}
```

**Required Fields**:
- `request_id` (string): ID of the request to accept
- `driver_id` (string): ID of the driver accepting the request

**Success Response** (200):
```json
{
  "success": true
}
```

**Error Response** (200):
```json
{
  "success": false,
  "message": "Error message"
}
```

---

### 6. Register Driver

Register a new driver account.

**Endpoint**: `POST /register_driver.php`

**Request Body**:
```json
{
  "name": "Driver Name",
  "email": "driver@example.com",
  "phone": "1234567890",
  "password": "securePassword123",
  "vehicleNumber": "ABC-123",
  "vehicleType": "ambulance"
}
```

**Required Fields**:
- `name` (string): Driver's full name
- `email` (string): Driver's email (must be unique)
- `phone` (string): Driver's phone number
- `password` (string): Driver's password (will be hashed)
- `vehicleNumber` (string): Vehicle registration number
- `vehicleType` (string): Either "ambulance" or "van"

**Success Response** (200):
```json
{
  "success": true
}
```

**Error Response** (200):
```json
{
  "success": false,
  "message": "Error message (e.g., 'Email already exists' or 'All fields are required')"
}
```

---

### 7. Login Driver

Authenticate a driver and get driver information.

**Endpoint**: `POST /login_driver.php`

**Request Body**:
```json
{
  "email": "driver@example.com",
  "password": "securePassword123"
}
```

**Required Fields**:
- `email` (string): Driver's email
- `password` (string): Driver's password

**Success Response** (200):
```json
{
  "success": true,
  "driver": {
    "id": "d_12345xyz",
    "name": "Driver Name",
    "email": "driver@example.com",
    "phone": "1234567890",
    "password": "hashed_password",
    "vehicleNumber": "ABC-123",
    "vehicleType": "ambulance",
    "isAvailable": true,
    "lat": "40.7128",
    "lng": "-74.0060",
    "updated_at": "2024-01-01 12:00:00",
    "location": {
      "lat": 40.7128,
      "lng": -74.0060
    }
  }
}
```

**Note**: The `password` field in the response is the hashed password. Do not expose this to the frontend in production.

**Error Response** (200):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 8. Update Driver Location

Update a driver's current GPS location.

**Endpoint**: `POST /update_location.php`

**Request Body**:
```json
{
  "driver_id": "d_12345xyz",
  "lat": 40.7128,
  "lng": -74.0060
}
```

**Required Fields**:
- `driver_id` (string): Driver's ID
- `lat` (float): Latitude coordinate
- `lng` (float): Longitude coordinate

**Success Response** (200):
```json
{
  "success": true
}
```

**Error Response** (200):
```json
{
  "success": false,
  "message": "Missing required fields" | "Error message"
}
```

---

## Error Handling

All endpoints return a JSON response with a `success` field:
- `success: true` indicates a successful operation
- `success: false` indicates an error, with a `message` field describing the error

## CORS Configuration

The API includes CORS headers to allow cross-origin requests. The current configuration allows requests from any origin. In production, restrict this to specific domains.

## Database Schema

### Drivers Table
```sql
- id (VARCHAR) PRIMARY KEY
- name (VARCHAR)
- email (VARCHAR) UNIQUE
- phone (VARCHAR)
- password (VARCHAR) - Hashed
- vehicleNumber (VARCHAR)
- vehicleType (VARCHAR) - 'ambulance' or 'van'
- isAvailable (TINYINT) - 0 or 1
- lat (DECIMAL)
- lng (DECIMAL)
- updated_at (TIMESTAMP)
```

### Requests Table
```sql
- id (VARCHAR) PRIMARY KEY
- citizen_name (VARCHAR)
- citizen_phone (VARCHAR)
- lat (DECIMAL)
- lng (DECIMAL)
- status (ENUM) - 'pending', 'accepted', 'completed', 'cancelled'
- driver_id (VARCHAR) - NULL or foreign key to drivers.id
- created_at (TIMESTAMP)
```

## Rate Limiting

Currently, there is no rate limiting implemented. Consider adding rate limiting in production to prevent abuse.

## Security Recommendations

1. **HTTPS**: Always use HTTPS in production
2. **Password Hashing**: Passwords are hashed using PHP's `password_hash()`
3. **Input Validation**: Add server-side validation for all inputs
4. **SQL Injection**: Using prepared statements prevents SQL injection
5. **CORS**: Restrict CORS to specific domains in production
6. **Rate Limiting**: Implement rate limiting on all endpoints
7. **Error Messages**: Don't expose sensitive database errors to clients

## Testing Examples

### Using cURL

**Create Request**:
```bash
curl -X POST http://localhost:8000/create_request.php \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","phone":"1234567890","lat":40.7128,"lng":-74.0060}'
```

**Login Driver**:
```bash
curl -X POST http://localhost:8000/login_driver.php \
  -H "Content-Type: application/json" \
  -d '{"email":"driver@example.com","password":"password123"}'
```

**Get Pending Requests**:
```bash
curl http://localhost:8000/get_requests.php
```

---

For more information, see the main [README.md](README.md) file.
