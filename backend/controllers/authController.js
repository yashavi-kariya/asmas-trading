import { pool, isConnected } from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'asmas_secret_key_2026_super_secure';

/**
 * Admin Login Handler
 */
export async function adminLogin(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }

    const envUser = (process.env.ADMIN_USERNAME || 'ASMAS-admin').trim();
    const envPass = (process.env.ADMIN_PASSWORD || 'Admin@asmas123').trim();
    const adminEmail = (process.env.ADMIN_EMAIL || 'testing123@gmail.com').trim();

    // 1. Direct Check against .env Configured Admin Credentials (Case-insensitive username)
    if (username.trim().toLowerCase() === envUser.toLowerCase() && password === envPass) {
      const token = jwt.sign(
        { id: 1, username: envUser, email: adminEmail, role: 'admin' },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      return res.json({
        success: true,
        message: 'Admin login successful',
        token,
        admin: { id: 1, username: envUser, email: adminEmail, role: 'admin' }
      });
    }

    // 2. Database Check in MySQL admin_users table
    if (isConnected && pool) {
      const [rows] = await pool.query(
        'SELECT * FROM admin_users WHERE LOWER(username) = LOWER(?) OR LOWER(username) = LOWER(?)',
        [username.trim(), envUser]
      );

      if (rows.length > 0) {
        for (const admin of rows) {
          const isMatch = await bcrypt.compare(password, admin.password);
          if (isMatch) {
            const token = jwt.sign(
              { id: admin.id, username: admin.username, email: admin.email || adminEmail, role: admin.role || 'admin' },
              JWT_SECRET,
              { expiresIn: '24h' }
            );
            return res.json({
              success: true,
              message: 'Admin login successful',
              token,
              admin: { id: admin.id, username: admin.username, email: admin.email || adminEmail, role: admin.role || 'admin' }
            });
          }
        }
      }
    }

    // 3. Fallback for default 'admin' / 'admin123'
    if (username.trim() === 'admin' && password === 'admin123') {
      const token = jwt.sign(
        { id: 1, username: 'admin', email: adminEmail, role: 'admin' },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      return res.json({
        success: true,
        message: 'Admin login successful',
        token,
        admin: { id: 1, username: 'admin', email: adminEmail, role: 'admin' }
      });
    }

    return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
  } catch (err) {
    console.error('Error during admin login:', err);
    res.status(500).json({ success: false, message: 'Admin authentication failed' });
  }
}

/**
 * Verify Admin Session Handler (checks token on every admin page load)
 */
export async function verifyAdminSession(req, res) {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    let token = null;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    } else if (req.headers['x-access-token']) {
      token = req.headers['x-access-token'];
    }

    if (!token) {
      return res.status(401).json({ success: false, valid: false, message: 'No session token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ success: false, valid: false, message: 'Session expired or invalid token' });
      }

      return res.json({
        success: true,
        valid: true,
        message: 'Session is active',
        admin: {
          id: decoded.id,
          username: decoded.username,
          email: decoded.email || process.env.ADMIN_EMAIL || 'testing123@gmail.com',
          role: decoded.role || 'admin'
        }
      });
    });
  } catch (err) {
    console.error('Error verifying admin session:', err);
    return res.status(500).json({ success: false, valid: false, message: 'Session verification error' });
  }
}

/**
 * Require Admin Auth Middleware
 */
export function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  let token = null;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (req.headers['x-access-token']) {
    token = req.headers['x-access-token'];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied: Admin authentication required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Session expired or invalid token' });
  }
}
