const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'senai2025',
    database: 'payment_system',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool;