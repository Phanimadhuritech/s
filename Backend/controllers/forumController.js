const Question = require('../models/Question');
const Answer = require('../models/Answer');

// @desc    Create a question
// @route   POST /api/forum/questions
exports.createQuestion = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    // Handle tags - could be array or comma-separated string
    let tagArray = [];
    if (Array.isArray(tags)) {
      tagArray = tags.filter(tag => tag && tag.trim());
    } else if (typeof tags === 'string' && tags.trim()) {
      tagArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag);
    }

    const question = await Question.create({
      title,
      content,
      tags: tagArray,
      author: req.user._id
    });

    res.status(201).json(question);
  } catch (error) {
    console.error('Create question error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all questions
// @route   GET /api/forum/questions
exports.getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({})
      .populate('author', 'name role')
      .sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single question with answers
// @route   GET /api/forum/questions/:id
exports.getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('author', 'name role')
      .populate({
        path: 'answers',
        populate: { path: 'author', select: 'name role' }
      });

    if (question) {
      res.json(question);
    } else {
      res.status(404).json({ message: 'Question not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Post an answer to a question
// @route   POST /api/forum/questions/:id/answers
exports.createAnswer = async (req, res) => {
  try {
    const { content } = req.body;
    const questionId = req.params.id;

    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const answer = await Answer.create({
      content,
      author: req.user._id,
      question: questionId
    });

    question.answers.push(answer._id);
    await question.save();

    const updatedQuestion = await Question.findById(questionId)
      .populate('author', 'name role')
      .populate({
        path: 'answers',
        populate: { path: 'author', select: 'name role' }
      });

    res.status(201).json(updatedQuestion);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
