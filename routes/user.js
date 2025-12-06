const express = require('express');
const router = express.Router();
const { getUser, updateUser, deleteUser, addFavorite, removeFavorite } = require('../controllers/userController');

// get user profile
router.get('/profile', getUser);

// update user profile
router.put('/profile', updateUser);

// delete user
router.delete('/profile', deleteUser);

// Add favorite driver
router.post('/favorites/:id', addFavorite);

// Remove favorite driver
router.delete('/favorites/:id', removeFavorite);

module.exports = router;
