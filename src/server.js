import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import pool from './db.js';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173'
}));
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.get('/api/health/db', async (_request, response) => {
  try {
    const result = await pool.query('SELECT current_database() AS database');
    response.json({ status: 'ok', database: result.rows[0].database });
  } catch (error) {
    console.error('Database health check failed:', error);
    response.status(503).json({ status: 'error', message: 'Database unavailable' });
  }
});

try {
  await pool.query('SELECT 1');
  app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
  });
} catch (error) {
  console.error('Could not connect to PostgreSQL:', error);
  process.exitCode = 1;
  await pool.end();
}
