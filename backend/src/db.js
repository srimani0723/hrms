const { Pool } = require("pg");
require("dotenv").config();

const db = new Pool({
  connectionString: process.env.NEON_URL,
  ssl: { rejectUnauthorized: false },
});

module.exports = db;
