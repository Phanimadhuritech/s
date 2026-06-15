const express = require('express');
const router = express.Router();
const {
  createQuestion,
  getQuestions,
  getQuestionById,
  createAnswer
} = require('../controllers/forumController');
const { protect } = require('../middleware/authMiddleware');

const { handleVote } = require('../controllers/voteController');

// Standard mappings for /questions
router.route('/questions')
  .post(protect, createQuestion)
  .get(getQuestions);

router.route('/questions/:id')
  .get(getQuestionById);

router.route('/questions/:id/answers')
  .post(protect, createAnswer);

// Compatibility mappings for /posts (matching frontend forumApi.js calls)
router.route('/posts')
  .post(protect, createQuestion)
  .get(getQuestions);

router.route('/posts/:id')
  .get(getQuestionById);

router.route('/posts/:id/replies')
  .post(protect, createAnswer);

// Vote aliases mapping from frontend API calls to polymorphic handleVote controller
router.post('/posts/:id/upvote', protect, (req, res, next) => {
  req.body = req.body || {};
  req.body.itemType = 'Question';
  req.body.itemId = req.params.id;
  req.body.voteType = 'upvote';
  next();
}, handleVote);

router.post('/posts/:id/downvote', protect, (req, res, next) => {
  req.body = req.body || {};
  req.body.itemType = 'Question';
  req.body.itemId = req.params.id;
  req.body.voteType = 'downvote';
  next();
}, handleVote);

module.exports = router;
