const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'roshini@1201',
    database: 'DIGIDARSHAN'
});

// Connect to database
db.connect((err) => {
    if (err) {
        console.error('MySQL connection error:', err);
    } else {
        console.log('✅ Connected to MySQL database');
    }
});

// Handle booking submission
app.post('/api/book', (req, res) => {
    console.log('Received booking request:', req.body);
    
    const { 
        name, 
        temple, 
        date, 
        time,
        email,
        phone,
        aadhaar,
        quantity,
        ticket_type
    } = req.body;
    
    // Validate required fields
    if (!name || !temple || !date || !time) {
        console.log('Missing fields:', { name, temple, date, time });
        return res.status(400).json({ 
            success: false,
            error: 'Missing required fields',
            received: req.body 
        });
    }

    // Generate booking ID
    const temple_prefix = temple.substring(0, 3).toUpperCase();
    const timestamp = new Date().getTime();
    const booking_id = `${temple_prefix}${timestamp}`;

    // Format the date and time properly
    const formattedDate = new Date(date).toISOString().split('T')[0];
    const formattedTime = time.length === 5 ? time + ':00' : time; // Ensure time has seconds

    // Create the SQL query with exact column order matching the table structure
    const query = `
        INSERT INTO bookings 
        (booking_id, visitor_name, temple_name, visit_date, visit_time, email, phone, 
         aadhaar_number, ticket_quantity, ticket_type, status, verified) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'valid', 0)
    `;

    // Prepare values in the exact same order as columns in the query
    const values = [
        booking_id,
        name,
        temple,
        formattedDate,
        formattedTime,
        email || null,
        phone || null,
        aadhaar || null,
        parseInt(quantity) || 1,
        ticket_type || 'general'
    ];    console.log('Executing query with values:', values);
    
    db.query(query, values, (err, result) => {
        if (err) {
            console.error('Booking error:', err);
            console.error('Query:', query);
            console.error('Values:', values);
            return res.status(500).json({ 
                success: false,
                error: 'Failed to create booking', 
                details: err.message,
                sqlMessage: err.sqlMessage,
                sqlState: err.sqlState
            });
        } else {
            console.log('Booking created successfully:', booking_id);
            res.json({ 
                success: true, 
                message: 'Booking created successfully', 
                booking_id: booking_id,
                details: result
            });
        }
    });
});

// Get all bookings
app.get('/api/bookings', (req, res) => {
    db.query('SELECT * FROM bookings ORDER BY visit_date, visit_time', (err, results) => {
        if (err) {
            console.error('Error fetching bookings:', err);
            res.status(500).json({ error: 'Database error' });
        } else {
            res.json(results);
        }
    });
});

// Verify booking
app.post('/api/verify', (req, res) => {
    const { booking_id } = req.body;
    if (!booking_id) {
        return res.status(400).json({ error: 'Booking ID required' });
    }

    db.query('UPDATE bookings SET verified = 1 WHERE booking_id = ?', [booking_id], (err, result) => {
        if (err) {
            console.error('Error verifying booking:', err);
            res.status(500).json({ error: 'Failed to verify booking' });
        } else {
            res.json({ message: 'Booking verified successfully' });
        }
    });
});

// Redirect root to webpage.html
app.get('/', (req, res) => {
    res.redirect('/webpage.html');
});

// Explicitly handle webpage.html route
app.get('/webpage.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/webpage.html'));
});
app.use((req, res, next) => {
    res.sendFile(path.join(__dirname, '../frontend', req.path), (err) => {
        if (err) {
            next();
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📁 Frontend served from: ${path.join(__dirname, '../frontend')}`);
});