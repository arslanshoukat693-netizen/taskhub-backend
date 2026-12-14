import pg from 'pg';

const { Pool } = pg;

const poolConfig = {
  connectionString: process.env.DATABASE_URL
};

if (process.env.DATABASE_HOST) {
  poolConfig.host = process.env.DATABASE_HOST;
}

const pool = new Pool(poolConfig);

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

export default pool;
