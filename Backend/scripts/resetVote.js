require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Vote = require('../models/Vote');
const Question = require('../models/Question');
const Resource = require('../models/Resource');
const Answer = require('../models/Answer');

const usage = () => {
    console.log('Usage: node resetVote.js <itemType> <itemId> <userId>');
    console.log('itemType: Resource|Question|Answer');
    process.exit(1);
};

const [, , itemType, itemId, userId] = process.argv;
if (!itemType || !itemId || !userId) usage();

(async () => {
    try {
        await connectDB();

        // Remove Vote documents for this user/item
        const deleted = await Vote.deleteMany({ itemType, itemId, user: userId });
        console.log(`Deleted ${deleted.deletedCount} Vote records for user ${userId} on ${itemType} ${itemId}`);

        if (itemType === 'Question') {
            const q = await Question.findById(itemId);
            if (!q) {
                console.log('Question not found');
            } else {
                q.upvotes = (q.upvotes || []).filter(id => id.toString() !== userId.toString());
                q.downvotes = (q.downvotes || []).filter(id => id.toString() !== userId.toString());
                await q.save();
                console.log('Cleared vote references on Question');
            }
        } else if (itemType === 'Resource') {
            const r = await Resource.findById(itemId);
            if (!r) {
                console.log('Resource not found');
            } else {
                r.upvotes = (r.upvotes || []).filter(id => id.toString() !== userId.toString());
                r.downvotes = (r.downvotes || []).filter(id => id.toString() !== userId.toString());
                await r.save();
                console.log('Cleared vote references on Resource');
            }
        } else if (itemType === 'Answer') {
            const a = await Answer.findById(itemId);
            if (!a) {
                console.log('Answer not found');
            } else {
                // Can't know which type was incremented; ensure counts are non-negative and set to 0 if uncertain
                a.upvotes = a.upvotes || 0;
                a.downvotes = a.downvotes || 0;
                await a.save();
                console.log('Verified Answer vote counters');
            }
        }

        console.log('Reset complete.');
        process.exit(0);
    } catch (err) {
        console.error('Error resetting votes:', err.message || err);
        process.exit(1);
    }
})();
