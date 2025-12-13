const express = require('express');
const router = express.Router();
const { getComments, addComment, deleteComment } = require('../controllers/commentsController');
const authMiddleware = require('../middleware/authMiddleware');

// get comments for a news
router.get('/:newsId', getComments);

// add comment (requires login)
router.post('/:newsId', authMiddleware, addComment);

// delete comment (requires login)
router.delete('/:commentId', authMiddleware, deleteComment);

module.exports = router;
