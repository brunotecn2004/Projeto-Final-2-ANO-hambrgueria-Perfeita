const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Deixe vazio se for o padrão do XAMPP
    database: 'hamburgueria_perfeita',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = db;