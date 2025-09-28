const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

// Create the connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'roshini@1201',
    database: 'DIGIDARSHAN'
});

// Read the SQL file
const sqlFile = path.join(__dirname, 'update_table.sql');
const sql = fs.readFileSync(sqlFile, 'utf8');

// Execute the SQL
db.query(sql, (err, results) => {
    if (err) {
        console.error('Error executing SQL:', err);
        process.exit(1);
    }
    console.log('Database table updated successfully');
    process.exit(0);
});