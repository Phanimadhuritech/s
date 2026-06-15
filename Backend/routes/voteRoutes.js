const express = require('express');
const router = express.Router();
const { handleVote } = require('../controllers/voteController');
const { protect } = require('../middleware/authMiddleware');

// Route for handling upvotes and downvotes (polymorphic)
router.post('/', protect, handleVote);

module.exports = router;
