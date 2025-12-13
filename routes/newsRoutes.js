const express = require('express');
const router = express.Router();
const { getNews, getNewsById, createNews, deleteNews } = require('../controllers/newsController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// get all news
router.get('/', getNews);

// get news by id
router.get('/:id', getNewsById);

// create news (admin only)
router.post('/', authMiddleware, adminMiddleware, createNews);

// delete news (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, deleteNews);

module.exports = router;
