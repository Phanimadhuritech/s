const express = require('express');
const router = express.Router();
const {
  uploadResource,
  getResources,
  getResourceById,
  deleteResource
} = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const { handleVote } = require('../controllers/voteController');

router.route('/')
  .post(protect, upload.single('file'), uploadResource)
  .get(getResources);

router.route('/:id')
  .get(getResourceById)
  .delete(protect, deleteResource);

// Vote aliases mapping from frontend API calls to polymorphic handleVote controller
router.post('/:id/upvote', protect, (req, res, next) => {
  req.body = req.body || {};
  req.body.itemType = 'Resource';
  req.body.itemId = req.params.id;
  req.body.voteType = 'upvote';
  next();
}, handleVote);

router.post('/:id/downvote', protect, (req, res, next) => {
  req.body = req.body || {};
  req.body.itemType = 'Resource';
  req.body.itemId = req.params.id;
  req.body.voteType = 'downvote';
  next();
}, handleVote);

module.exports = router;
