import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST || "db",
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

export default pool;

try {
    await pool.query("SELECT NOW()");
    console.log("PostgreSQL connected successfully!");
} catch (error) {
    console.error("Could not connect to PostgreSQL:", error);
}