import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

let pool = null;
let isConnected = false;

function createDbPool(host) {
  return mysql.createPool({
    host: host || process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'asmas_trading',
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
  }).catch(async () => {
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
      } catch {
        isConnected = false;
      }
    } else {
      isConnected = false;
    }
  });
} catch {
  isConnected = false;
}

export function getIsConnected() {
  return isConnected;
}

export function setIsConnected(val) {
  isConnected = Boolean(val);
}

export { pool, isConnected };
