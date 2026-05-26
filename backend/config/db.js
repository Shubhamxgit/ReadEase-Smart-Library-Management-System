const mysql = require("mysql2/promise");
require("dotenv").config();

// A connection pool is better than opening a new database connection for every request.
// MySQL reuses available connections from this pool when APIs are called.
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "readease_db",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
