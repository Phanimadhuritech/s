const mongoose = require('mongoose');

const whiteboardSchema = new mongoose.Schema({
    roomId: { type: String, required: true, unique: true },
    // pages: array of pages within a room. Each page has an id, title, strokes and optional snapshot
    pages: [
        {
            pageId: { type: String, required: true },
            title: { type: String, default: 'Untitled' },
            strokes: { type: Array, default: [] },
            image: { type: String }
        }
    ]
}, { timestamps: true });

const Whiteboard = mongoose.model('Whiteboard', whiteboardSchema);
module.exports = Whiteboard;
