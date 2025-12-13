const { db } = require('../db');

// get all news
function getNews(req, res) {
  const query = `SELECT * FROM news ORDER BY createdAt DESC`;
  db.all(query, (err, news) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json(news);
  });
}

// get news by id
function getNewsById(req, res) {
  const newsId = req.params.id;
  const query = `SELECT * FROM news WHERE id = ?`;
  db.get(query, [newsId], (err, news) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!news) {
      return res.status(404).json({ error: 'News not found' });
    }
    res.status(200).json(news);
  });
}

// create news
function createNews(req, res) {
  const title = req.body.title;
  const content = req.body.content;
  const userId = req.userId;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const query = `SELECT name FROM users WHERE id = ?`;
  db.get(query, [userId], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    const createdAt = new Date().toISOString();
    const insertQuery = `INSERT INTO news (title, content, author, createdAt) VALUES (?,?,?,?)`;
    db.run(insertQuery, [title, content, user.name, createdAt], (err) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({ message: 'News created successfully' });
    });
  });
}

// delete news
function deleteNews(req, res) {
  const newsId = req.params.id;
  const query = `DELETE FROM news WHERE id = ?`;
  db.run(query, [newsId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json({ message: 'News deleted successfully' });
  });
}

module.exports = {
  getNews,
  getNewsById,
  createNews,
  deleteNews
};
