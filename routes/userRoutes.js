const express = require('express');
const router = express.Router();
const { getUser, updateUser, deleteUser, addFavorite, removeFavorite, addFavoriteTeam, removeFavoriteTeam } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// get user profile
router.get('/profile', authMiddleware, getUser);

// update user profile
router.put('/profile', authMiddleware, updateUser);

// delete user
router.delete('/profile', authMiddleware, deleteUser);

// add favorite driver
router.post('/favorites/:id', authMiddleware, addFavorite);

// remove favorite driver
router.delete('/favorites/:id', authMiddleware, removeFavorite);

// add favorite team
router.post('/favorite-teams/:id', authMiddleware, addFavoriteTeam);

// remove favorite team
router.delete('/favorite-teams/:id', authMiddleware, removeFavoriteTeam);

module.exports = router;
