-- Drop the existing table and recreate with correct structure
DROP TABLE IF EXISTS bookings;

CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id VARCHAR(50) NOT NULL UNIQUE,
    visitor_name VARCHAR(100) NOT NULL,
    temple_name VARCHAR(100) NOT NULL,
    visit_date DATE NOT NULL,
    visit_time TIME,
    email VARCHAR(100),
    phone_number VARCHAR(15),
    aadhaar_number VARCHAR(12),
    ticket_quantity INT DEFAULT 1,
    ticket_type VARCHAR(20) DEFAULT 'general',
    status VARCHAR(20) DEFAULT 'valid',
    verified TINYINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_booking_id (booking_id),
    INDEX idx_temple_date (temple_name, visit_date)
);