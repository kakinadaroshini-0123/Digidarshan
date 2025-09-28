const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'roshini@1201',
    database: 'DIGIDARSHAN'
});

// First, drop the existing table
const dropTable = `DROP TABLE IF EXISTS bookings;`;

// Then create the table with the correct structure
const createTable = `
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id VARCHAR(50) NOT NULL UNIQUE,
    visitor_name VARCHAR(100) NOT NULL,
    temple_name VARCHAR(100) NOT NULL,
    visit_date DATE NOT NULL,
    visit_time TIME,
    email VARCHAR(100),
    phone VARCHAR(15),
    aadhaar_number VARCHAR(12),
    ticket_quantity INT DEFAULT 1,
    ticket_type VARCHAR(20) DEFAULT 'general',
    status VARCHAR(20) DEFAULT 'valid',
    verified TINYINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_booking_id (booking_id),
    INDEX idx_temple_date (temple_name, visit_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
`;

// Execute the queries
db.query(dropTable, (err) => {
    if (err) {
        console.error('Error dropping table:', err);
        process.exit(1);
    }
    console.log('Old table dropped successfully');

    db.query(createTable, (err) => {
        if (err) {
            console.error('Error creating table:', err);
            process.exit(1);
        }
        console.log('New table created successfully');
        process.exit(0);
    });
});