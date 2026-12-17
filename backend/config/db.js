import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = process.env.SQLITE_DB_PATH
  ? path.resolve(process.env.SQLITE_DB_PATH)
  : path.join(__dirname, '..', 'data', 'asmas.sqlite');

let db = null;
let isConnected = false;

function saveDatabase() {
  if (!db) return;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

const readyPromise = (async () => {
  try {
    const SQL = await initSqlJs();
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

    if (fs.existsSync(DB_PATH)) {
      const fileBuffer = fs.readFileSync(DB_PATH);
      db = new SQL.Database(fileBuffer);
    } else {
      db = new SQL.Database();
      saveDatabase();
    }

    isConnected = true;
    console.log(`✅ SQLite database connected (${DB_PATH}).`);
  } catch (err) {
    isConnected = false;
    console.error('❌ SQLite initialization failed:', err.message);
  }
})();

function normalizeParams(params = []) {
  return params.map((p) => (p === undefined ? null : p));
}

async function query(sql, params = []) {
  await readyPromise;
  if (!db) {
    throw new Error('SQLite database is not initialized');
  }

  const trimmed = sql.trim();
  const isReadQuery = /^(SELECT|PRAGMA|WITH)\b/i.test(trimmed);
  const safeParams = normalizeParams(params);

  if (isReadQuery) {
    const stmt = db.prepare(trimmed);
    try {
      if (safeParams.length > 0) {
        stmt.bind(safeParams);
      }
      const rows = [];
      while (stmt.step()) {
        rows.push(stmt.getAsObject());
      }
      return [rows];
    } finally {
      stmt.free();
    }
  }

  if (safeParams.length > 0) {
    const stmt = db.prepare(trimmed);
    try {
      stmt.run(safeParams);
    } finally {
      stmt.free();
    }
  } else {
    db.run(trimmed);
  }

  const meta = db.exec('SELECT last_insert_rowid() AS insertId, changes() AS affectedRows');
  const insertId = meta[0]?.values?.[0]?.[0] ?? 0;
  const affectedRows = meta[0]?.values?.[0]?.[1] ?? 0;

  saveDatabase();
  return [{ insertId, affectedRows }];
}

const pool = {
  query,
  getConnection: async () => {
    await readyPromise;
    return {
      query,
      release: () => {}
    };
  }
};

export function getIsConnected() {
  return isConnected;
}

export function setIsConnected(val) {
  isConnected = Boolean(val);
}

export { pool, isConnected, readyPromise };
