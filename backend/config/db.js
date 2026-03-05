const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'ems_db'
});

db.connect((err) => {
  if (err) {
    console.log('Database connection error:', err);
    return;
  }
  console.log('Connected to the database.');
});

module.exports = db;
