const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Log all requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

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
        console.log('Server will start without database connection');
    } else {
        console.log('✅ Connected to MySQL database');
    }
});

// Test route
app.get('/api/test', (req, res) => {
    res.json({ message: 'API is working!' });
});

// Book appointment route
app.post('/api/book', async (req, res) => {
    console.log('Received booking request:', req.body);

    const { name, temple, date, time } = req.body;

    // Validate input
    if (!name || !temple || !date || !time) {
        console.log('Missing required fields');
        return res.status(400).json({
            success: false,
            error: 'Missing required fields',
            received: req.body
        });
    }

    // Generate booking ID
    const prefix = temple.substring(0, 3).toUpperCase();
    const timestamp = Date.now();
    const booking_id = `${prefix}${timestamp}`;

    try {
        // Insert booking
        const query = `
            INSERT INTO bookings (
                booking_id, 
                visitor_name, 
                temple_name, 
                visit_date, 
                visit_time, 
                status,
                verified
            ) VALUES (?, ?, ?, ?, ?, 'valid', 0)
        `;

        const values = [booking_id, name, temple, date, time];
        console.log('Executing query with values:', values);

        db.query(query, values, (error, results) => {
            if (error) {
                console.error('Database error:', error);
                return res.status(500).json({
                    success: false,
                    error: 'Database error',
                    details: error.message
                });
            }

            console.log('Booking created successfully:', results);
            res.json({
                success: true,
                message: 'Booking created successfully',
                booking_id: booking_id
            });
        });
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({
            success: false,
            error: 'Server error',
            details: error.message
        });
    }
});

// Get all bookings
app.get('/api/bookings', (req, res) => {
    db.query('SELECT * FROM bookings ORDER BY visit_date, visit_time', (err, results) => {
        if (err) {
            console.error('Error fetching bookings:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/webpage.html'));
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`\nTest the booking system:`);
    console.log(`1. Open: http://localhost:${PORT}/test-booking.html`);
    console.log(`2. Fill out the form`);
    console.log(`3. Check server logs for request details\n`);
});