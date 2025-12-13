const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('f1racehub.db');

console.log('\n=== USERS ===');
db.all('SELECT id, email, isAdmin FROM users', (err, rows) => {
  if (err) console.error(err);
  else console.log(JSON.stringify(rows, null, 2));
  
  console.log('\n=== COMMENTS ===');
  db.all('SELECT * FROM comments', (err, rows) => {
    if (err) console.error(err);
    else console.log(JSON.stringify(rows, null, 2));
    db.close();
  });
});
