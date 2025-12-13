const { db } = require('../db');

// get comments for a news
function getComments(req, res) {
  const newsId = req.params.newsId;
  const query = `SELECT * FROM comments WHERE newsId = ? ORDER BY createdAt DESC`;
  db.all(query, [newsId], (err, comments) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json(comments);
  });
}

// add comment
function addComment(req, res) {
  const newsId = req.params.newsId;
  const userId = req.userId;
  const comment = req.body.comment;

  if (!comment) {
    return res.status(400).json({ error: 'Comment is required' });
  }

  const createdAt = new Date().toISOString();
  const query = `INSERT INTO comments (newsId, userId, comment, createdAt) VALUES (?,?,?,?)`;
  db.run(query, [newsId, userId, comment, createdAt], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ message: 'Comment added successfully' });
  });
}

// delete comment
function deleteComment(req, res) {
  const commentId = req.params.commentId;
  const userId = req.userId;

  const query = `DELETE FROM comments WHERE id = ? AND userId = ?`;
  db.run(query, [commentId, userId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json({ message: 'Comment deleted successfully' });
  });
}

module.exports = {
  getComments,
  addComment,
  deleteComment
};
