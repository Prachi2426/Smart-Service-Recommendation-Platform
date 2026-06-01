const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "ai_service_platform",
  password: "Prachi@2605",
  port: 5432,
});

module.exports = pool;