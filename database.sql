-- ResQ Emergency Rescue Application Database Schema
-- Production Ready with Admin System

-- Drop tables if they exist (for fresh installs)
DROP TABLE IF EXISTS requests;
DROP TABLE IF EXISTS drivers;
DROP TABLE IF EXISTS admins;

-- Drivers Table
CREATE TABLE drivers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    vehicleNumber VARCHAR(50) NOT NULL,
    vehicleType ENUM('ambulance', 'van') NOT NULL,
    isAvailable TINYINT(1) DEFAULT 0,
    lat DECIMAL(10, 8) DEFAULT 0,
    lng DECIMAL(11, 8) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_isAvailable (isAvailable),
    INDEX idx_created_at (created_at)
);

-- Requests Table (Public Emergency Requests)
CREATE TABLE requests (
    id VARCHAR(50) PRIMARY KEY,
    citizen_name VARCHAR(100) NOT NULL,
    citizen_phone VARCHAR(20) NOT NULL,
    lat DECIMAL(10, 8) NOT NULL,
    lng DECIMAL(11, 8) NOT NULL,
    address VARCHAR(255) DEFAULT NULL,
    status ENUM('pending', 'accepted', 'completed', 'cancelled') DEFAULT 'pending',
    driver_id VARCHAR(50) DEFAULT NULL,
    notes TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL DEFAULT NULL,
    FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL,
    INDEX idx_status (status),
    INDEX idx_driver_id (driver_id),
    INDEX idx_created_at (created_at),
    INDEX idx_citizen_phone (citizen_phone)
);

-- Admins Table (For viewing collected data)
CREATE TABLE admins (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('super_admin', 'admin', 'viewer') DEFAULT 'viewer',
    is_active TINYINT(1) DEFAULT 1,
    last_login TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_is_active (is_active)
);

-- Insert Default Admin Account
-- Username: admin
-- Password: admin123
-- CHANGE THIS PASSWORD IMMEDIATELY AFTER SETUP!
INSERT INTO admins (id, username, email, password, full_name, role) 
VALUES (
    'admin_001',
    'admin',
    'admin@resqapp.com',
    'admin987', -- password: admin123
    'System Administrator',
    'super_admin'
);

-- Sample Indexes for Performance Optimization
-- These help speed up common queries

-- Statistics views can be created if needed
-- CREATE OR REPLACE VIEW request_stats AS
-- SELECT 
--     DATE(created_at) as date,
--     status,
--     COUNT(*) as count
-- FROM requests
-- GROUP BY DATE(created_at), status;
