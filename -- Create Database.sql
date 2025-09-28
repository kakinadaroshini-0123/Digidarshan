-- Create Database
CREATE DATABASE DIGIDARSHAN;

-- Use Database
USE DIGIDARSHAN;

-- Create Bookings Table
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id VARCHAR(50) UNIQUE NOT NULL,
    visitor_name VARCHAR(100) NOT NULL,
    temple_name VARCHAR(100) NOT NULL,
    visit_date DATE NOT NULL,
    visit_time TIME NOT NULL,
    status ENUM('valid','expired') DEFAULT 'valid',
    verified TINYINT(1) DEFAULT 0
);
INSERT INTO bookings (booking_id, visitor_name, temple_name, visit_date, visit_time, status)
VALUES
('AMB2025091001', 'Raj Patel', 'Ambaji Temple', '2025-09-28', '10:00:00', 'valid'),
('SOM2025091001', 'Meera Desai', 'Somnath Temple', '2025-09-28', '09:30:00', 'valid'),
('DWA2025091001', 'Sanjay Mehta', 'Dwarka Temple', '2025-09-28', '10:30:00', 'valid');

