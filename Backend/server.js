// server.js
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
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'roshini@1201',  // This is your MySQL password
    database: 'DIGIDARSHAN',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test route to verify server is working
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!' });
});

db.connect(err => {
  if (err) {
    console.error('MySQL connection error:', err.message);
    process.exit(1);
  }
  console.log('✅ MySQL Connected');
});

// Helper: generate booking_id
function genBookingId() {
  const d = new Date();
  const s = d.getFullYear().toString()
          + String(d.getMonth()+1).padStart(2,'0')
          + String(d.getDate()).padStart(2,'0')
          + String(d.getHours()).padStart(2,'0')
          + String(d.getMinutes()).padStart(2,'0')
          + String(d.getSeconds()).padStart(2,'0');
  const rand = Math.floor(Math.random()*900 + 100); // 3 digit
  return 'BD' + s + rand; // BD20250928143000123
}

// POST /api/book  -> create booking
app.post('/api/book', (req, res) => {
  const { name, email, date, temple, time, phone, aadhaar, quantity, ticket_type } = req.body;
  if (!name || !date) return res.status(400).json({ success: false, error: 'Name and date required' });

  const booking_id = genBookingId();
  const visit_time = time || null;
  const temple_name = temple || null;

  const sql = `INSERT INTO bookings (booking_id, name, email, temple_name, visit_date, visit_time, status, verified)
               VALUES (?, ?, ?, ?, ?, ?, 'valid', 0)`;
  db.query(sql, [booking_id, name, email, temple_name, date, visit_time], (err, result) => {
    if (err) {
      console.error('INSERT error', err);
      return res.status(500).json({ message: 'DB insert failed', error: err.message });
    }
    return res.json({ message: 'Booking created', booking_id });
  });
});

// POST /verify  -> verify by booking_id
app.post('/verify', (req, res) => {
  const bookingId = req.body.bookingId;
  if (!bookingId) return res.status(400).json({ status: 'invalid', message: 'bookingId required' });

  const query = 'SELECT * FROM bookings WHERE booking_id = ?';
  db.query(query, [bookingId], (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err.message });
    if (results.length === 0) return res.json({ status: 'invalid' });

    const booking = results[0];

    // if valid and not yet verified -> mark verified
    if (booking.status === 'valid' && booking.verified === 0) {
      db.query('UPDATE bookings SET verified = 1 WHERE booking_id = ?', [bookingId], (uErr) => {
        if (uErr) console.error('update verify error', uErr);
        // return updated response (set verified to 1 locally to show)
        booking.verified = 1;
        return res.json({ status: booking.status, verified: 1, booking });
      });
    } else {
      // return booking info (expired or already verified)
      return res.json({ status: booking.status, verified: booking.verified, booking });
    }
  });
});

// GET /stats -> totals for today and morning count
app.get('/stats', (req, res) => {
  const today = new Date().toISOString().slice(0,10); // YYYY-MM-DD

  const totalsSql = 'SELECT COUNT(*) AS total FROM bookings WHERE visit_date = ?';
  const verifiedSql = 'SELECT COUNT(*) AS verified FROM bookings WHERE visit_date = ? AND verified = 1';
  const pendingSql = 'SELECT COUNT(*) AS pending FROM bookings WHERE visit_date = ? AND verified = 0';
  // morning onwards: visitors with visit_time >= '06:00:00' and visit_date = today
  const morningSql = "SELECT COUNT(*) AS morning FROM bookings WHERE visit_date = ? AND visit_time >= '06:00:00'";

  db.query(totalsSql, [today], (err, totalRes) => {
    if (err) return res.status(500).json({ error: err.message });
    db.query(verifiedSql, [today], (err2, verifiedRes) => {
      if (err2) return res.status(500).json({ error: err2.message });
      db.query(pendingSql, [today], (err3, pendingRes) => {
        if (err3) return res.status(500).json({ error: err3.message });
        db.query(morningSql, [today], (err4, morningRes) => {
          if (err4) return res.status(500).json({ error: err4.message });
          return res.json({
            total: totalRes[0].total,
            verified: verifiedRes[0].verified,
            pending: pendingRes[0].pending,
            morning_count: morningRes[0].morning
          });
        });
      });
    });
  });
});

// start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));