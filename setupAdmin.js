// Create admin account
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');

const db = new sqlite3.Database('f1racehub.db', (err) => {
  if (err) {
    console.log('Error: ' + err);
    process.exit(1);
  }
});

const email = 'admin@f1racehub.com';
const password = 'admin123';
const name = 'Admin';

bcrypt.hash(password, 10, (err, hashedPassword) => {
  if (err) {
    console.log('Hash error: ' + err);
    process.exit(1);
  }

  const sql = `INSERT INTO users (name, email, password, isAdmin) VALUES (?,?,?,?)`;
  db.run(sql, [name, email, hashedPassword, 1], (err) => {
    if (err) {
      console.log('Error creating admin: ' + err);
      process.exit(1);
    }

    console.log('Admin created!');
    console.log('Email: ' + email);
    console.log('Password: ' + password);
    
    db.close();
    process.exit(0);
  });
});
