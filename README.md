# DigiDarshan - Temple Visit Booking System

## Overview
DigiDarshan is a web-based temple visit booking system that allows devotees to schedule their temple visits online. The system currently supports bookings for multiple temples including Somnath, Ambaji, Dwarka, and Pavagadh.

## Features
- Online temple visit booking
- Multiple temple support
- Different darshan types (General, Special, VIP)
- Digital ticket generation
- Booking verification system
- Volunteer management portal

## Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- Web browser (Chrome, Firefox, or Edge recommended)

## Project Structure
```
digidarshan/
├── Backend/
│   ├── package.json
│   ├── server_new.js
│   ├── reset_db.js
│   └── update_table.sql
└── frontend/
    ├── webpage.html          # Main landing page
    ├── somnath.html         # Somnath temple info
    ├── sombook.html         # Somnath booking page
    ├── dwarka.html          # Dwarka temple info
    ├── dwabook.html         # Dwarka booking page
    ├── ambaji.html          # Ambaji temple info
    ├── ambbook.html         # Ambaji booking page
    ├── pavagadh.html        # Pavagadh temple info
    └── pavbook.html         # Pavagadh booking page
```

## Setup Instructions

### 1. Database Setup
1. Install MySQL if not already installed
2. Create a new database:
```sql
CREATE DATABASE DIGIDARSHAN;
```

3. Update MySQL connection details in `Backend/server_new.js`:
```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'your_username',
    password: 'your_password',
    database: 'DIGIDARSHAN'
});
```

4. Run the database setup script:
```bash
cd Backend
node reset_db.js
```

### 2. Backend Setup
1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install express mysql2 cors
```

3. Start the server:
```bash
node server_new.js
```

The server will start on http://localhost:3000

### 3. Frontend Setup
1. No additional setup required for frontend
2. Access the application at http://localhost:3000/webpage.html

## API Endpoints

### POST /api/book
Creates a new booking
```javascript
{
  "name": "string",
  "temple": "string",
  "date": "YYYY-MM-DD",
  "time": "HH:mm",
  "email": "string",
  "phone": "string",
  "aadhaar": "string",
  "quantity": "number",
  "ticket_type": "string"
}
```

### GET /api/bookings
Retrieves all bookings

## Database Schema

### bookings table
```sql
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
);
```

## Common Issues and Solutions

### 1. Database Connection Issues
If you can't connect to the database:
- Verify MySQL is running
- Check username and password
- Ensure the DIGIDARSHAN database exists
- Verify port 3306 is not blocked

### 2. Server Won't Start
If the server fails to start:
- Check if port 3000 is available
- Verify all dependencies are installed
- Check MySQL connection details

### 3. Booking Failures
If bookings aren't being saved:
- Check browser console for errors
- Verify server logs
- Ensure all required fields are filled
- Check database table structure

## Security Considerations
1. Store sensitive data securely
2. Use environment variables for credentials
3. Implement proper input validation
4. Add rate limiting for API endpoints
5. Use HTTPS in production

## Future Improvements
1. Add user authentication
2. Implement payment gateway
3. Add email notifications
4. Create mobile app
5. Add admin dashboard

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
This project is licensed under the MIT License.