const express = require('express');
const router = express.Router();
const { registerUser, loginUser, forgotPassword, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.get('/profile', protect, getUserProfile);

module.exports = router;
