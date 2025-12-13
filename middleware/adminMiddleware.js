const { db } = require('../db');

function adminMiddleware(req, res, next) {
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `SELECT isAdmin FROM users WHERE id = ?`;
  db.get(query, [userId], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!row || !row.isAdmin) {
      return res.status(403).json({ error: 'Admin access required' });
    }

    next();
  });
}

module.exports = adminMiddleware;
