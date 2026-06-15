const Vote = require('../models/Vote');
const Resource = require('../models/Resource');
const Question = require('../models/Question');
const Answer = require('../models/Answer');

// Map model names to actual mongoose models
const modelMap = {
  Resource: Resource,
  Question: Question,
  Answer: Answer
};

// @desc    Upvote or Downvote an item
// @route   POST /api/votes (and alias routes)
exports.handleVote = async (req, res) => {
  try {
    req.body = req.body || {};
    const { itemType, itemId, voteType } = req.body; // voteType: 'upvote' or 'downvote'
    const userId = req.user._id;

    console.log('[voteController] vote request:', { itemType, itemId, voteType, userId: userId?.toString() });
    console.log('[voteController] auth header:', req.headers.authorization ? '[REDACTED]' : 'none');
    if (!['Resource', 'Question', 'Answer'].includes(itemType)) {
      return res.status(400).json({ message: 'Invalid item type' });
    }

    if (!['upvote', 'downvote'].includes(voteType)) {
      return res.status(400).json({ message: 'Invalid vote type' });
    }

    // Special handling for Answer since schema stores numeric counts
    if (itemType === 'Answer') {
      const answer = await Answer.findById(itemId);
      if (!answer) return res.status(404).json({ message: 'Answer not found' });

      // Check existing Vote record for this user-item
      const existing = await Vote.findOne({ user: userId, itemType: 'Answer', itemId });

      if (existing) {
        if (existing.voteType === voteType) {
          // Toggle off: remove vote record and decrement counter
          await existing.deleteOne();
          answer[voteType] = Math.max(0, (answer[voteType] || 0) - 1);
        } else {
          // Switch vote: update record and adjust counters
          existing.voteType = voteType;
          await existing.save();
          // decrement opposite, increment requested
          const opposite = voteType === 'upvote' ? 'downvote' : 'upvote';
          answer[opposite] = Math.max(0, (answer[opposite] || 0) - 1);
          answer[voteType] = (answer[voteType] || 0) + 1;
        }
      } else {
        // New vote: create record and increment counter
        await Vote.create({ user: userId, itemType: 'Answer', itemId, voteType });
        answer[voteType] = (answer[voteType] || 0) + 1;
      }

      await answer.save();
      return res.json(answer);
    }

    // For Resource and Question, use array-of-user-ids pattern
    const Model = modelMap[itemType];
    const item = await Model.findById(itemId);

    if (!item) {
      return res.status(404).json({ message: `${itemType} not found` });
    }

    const oppositeVote = voteType === 'upvote' ? 'downvote' : 'upvote';
    const voteProp = voteType === 'upvote' ? 'upvotes' : 'downvotes';
    const oppositeProp = oppositeVote === 'upvote' ? 'upvotes' : 'downvotes';

    // Ensure upvotes/downvotes are arrays (for older/dirty data)
    if (!Array.isArray(item.upvotes)) item.upvotes = [];
    if (!Array.isArray(item.downvotes)) item.downvotes = [];

    const userAlreadyVoted = item[voteProp].some(id => id.toString() === userId.toString());
    const userVotedOpposite = item[oppositeProp].some(id => id.toString() === userId.toString());

    if (userAlreadyVoted) {
      item[voteProp] = item[voteProp].filter(id => id.toString() !== userId.toString());
    } else {
      item[voteProp].push(userId);
      if (userVotedOpposite) {
        item[oppositeProp] = item[oppositeProp].filter(id => id.toString() !== userId.toString());
      }
    }

    await item.save();

    let responseItem = item;
    if (itemType === 'Resource') {
      responseItem = await Model.findById(itemId).populate('uploadedBy', 'name email');
    } else if (itemType === 'Question') {
      responseItem = await Model.findById(itemId).populate('author', 'name role');
    }

    return res.json(responseItem);
  } catch (error) {
    console.error('[voteController] error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
