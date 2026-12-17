import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

let pool = null;
let isConnected = false;

function createDbPool(host) {
  const useSsl = (process.env.DB_SSL || '').trim().toLowerCase() === 'true';
  return mysql.createPool({
    host: host || process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'asmas_trading',
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 5000
  });
}

try {
  pool = createDbPool(process.env.DB_HOST || 'localhost');
  // Proactive non-intrusive connection verification
  pool.getConnection().then(conn => {
    conn.release();
    isConnected = true;
    console.log('✅ Database connected.');
  }).catch(async (err) => {
    // Transparent loopback retry for Windows localhost IPv6 resolution
    const configuredHost = (process.env.DB_HOST || 'localhost').trim().toLowerCase();
    if (configuredHost === 'localhost') {
      try {
        const fallbackPool = createDbPool('127.0.0.1');
        const conn2 = await fallbackPool.getConnection();
        conn2.release();
        pool = fallbackPool;
        isConnected = true;
        console.log('✅ Database connected.');
      } catch (fallbackErr) {
        isConnected = false;
        console.error('❌ Database connection failed:', fallbackErr.code || '', fallbackErr.message);
      }
    } else {
      isConnected = false;
      console.error('❌ Database connection failed:', err.code || '', err.message);
    }
  });
} catch (err) {
  isConnected = false;
  console.error('❌ Database pool error:', err.code || '', err.message);
}

export function getIsConnected() {
  return isConnected;
}

export function setIsConnected(val) {
  isConnected = Boolean(val);
}

export { pool, isConnected };
