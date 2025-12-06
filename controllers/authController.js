// auth controller - signup, login, logout

const bcrypt = require('bcryptjs');
const { db } = require('../db');
const fs = require('fs');
const path = require('path');

// log auth events
function logAuthEvent(event, email, status, ip) {
  const timestamp = new Date().toISOString();
  const logMessage = `${timestamp} - ${event} - ${email} - ${status} - IP: ${ip}\n`;
  const logFile = path.join(__dirname, '../logs/auth.log');
  
  fs.appendFileSync(logFile, logMessage, 'utf-8');
}

// signup
function signup(req, res) {
  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;
  const ip = req.ip;

  if (!name || !email || !password) {
    logAuthEvent('SIGNUP', email, 'FAILED - Missing fields', ip);
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  // hashing password
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      logAuthEvent('SIGNUP', email, 'FAILED - Hash error', ip);
      return res.status(500).json({ error: 'Error hashing password' });
    }

    // insert user to db
    const query = `INSERT INTO users (name, email, password) VALUES (?,?,?)`;
    db.run(query, [name, email, hashedPassword], (err) => {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          logAuthEvent('SIGNUP', email, 'FAILED - Email exists', ip);
          return res.status(400).json({ error: 'Email already exists' });
        }
        logAuthEvent('SIGNUP', email, 'FAILED - Database error', ip);
        return res.status(500).json({ error: 'Database error' });
      }

      logAuthEvent('SIGNUP', email, 'SUCCESS', ip);
      res.status(201).json({ message: 'User registered successfully', email: email });
    });
  });
}

// login
function login(req, res) {
  const email = req.body.email;
  const password = req.body.password;
  const ip = req.ip;

  if (!email || !password) {
    logAuthEvent('LOGIN', email, 'FAILED - Missing fields', ip);
    return res.status(400).json({ error: 'Email and password are required' });
  }

  // finding user by email
  const query = `SELECT id, password FROM users WHERE email = ?`;
  db.get(query, [email], (err, row) => {
    if (err) {
      logAuthEvent('LOGIN', email, 'FAILED - Database error', ip);
      return res.status(500).json({ error: 'Database error' });
    }

    if (!row) {
      logAuthEvent('LOGIN', email, 'FAILED - User not found', ip);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // comparing passwords
    bcrypt.compare(password, row.password, (err, match) => {
      if (err) {
        logAuthEvent('LOGIN', email, 'FAILED - Compare error', ip);
        return res.status(500).json({ error: 'Error comparing password' });
      }

      if (!match) {
        logAuthEvent('LOGIN', email, 'FAILED - Wrong password', ip);
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // setting cookie
      res.cookie('userId', row.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict',
        maxAge: 3600000
      });

      logAuthEvent('LOGIN', email, 'SUCCESS', ip);
      res.status(200).json({ message: 'Login successful', userId: row.id });
    });
  });
}

// logout
function logout(req, res) {
  const ip = req.ip;
  
  res.clearCookie('userId');
  
  logAuthEvent('LOGOUT', 'User', 'SUCCESS', ip);
  res.status(200).json({ message: 'Logged out successfully' });
}

module.exports = { signup, login, logout };
