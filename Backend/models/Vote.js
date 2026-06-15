const mongoose = require('mongoose');

// Generic voting schema linked to Resource, Question, or Answer
const voteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  itemType: { type: String, enum: ['Resource', 'Question', 'Answer'], required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'itemType' },
  voteType: { type: String, enum: ['upvote', 'downvote'], required: true }
}, { timestamps: true });

// Ensure a user can only vote once per item
voteSchema.index({ user: 1, itemId: 1, itemType: 1 }, { unique: true });

const Vote = mongoose.model('Vote', voteSchema);
module.exports = Vote;
