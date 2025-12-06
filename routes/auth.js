const express = require('express');
const router = express.Router();
const { signup, login, logout } = require('../controllers/authController');
const { validateSignup, validateLogin, handleValidationErrors } = require('../validators/validators');

// signup route
router.post('/signup', validateSignup, handleValidationErrors, signup);

// login route
router.post('/login', validateLogin, handleValidationErrors, login);

// logout route
router.post('/logout', logout);

module.exports = router;
