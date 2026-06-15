const Whiteboard = require('../models/Whiteboard');
const { v4: uuidv4 } = require('uuid');

// @desc    Get pages list for a room
// @route   GET /api/whiteboard/:roomId/pages
// @access  Public
const listPages = async (req, res) => {
    try {
        const { roomId } = req.params;
        const board = await Whiteboard.findOne({ roomId });
        if (!board) return res.json({ roomId, pages: [] });
        const pages = board.pages.map(p => ({ pageId: p.pageId, title: p.title, createdAt: p.createdAt }));
        res.json({ roomId: board.roomId, pages });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Create a new page in a room
// @route   POST /api/whiteboard/:roomId/pages
// @access  Public
const createPage = async (req, res) => {
    try {
        const { roomId } = req.params;
        const { title } = req.body;
        const pageId = uuidv4();

        const page = { pageId, title: title || 'Untitled', strokes: [] };
        const board = await Whiteboard.findOneAndUpdate(
            { roomId },
            { $push: { pages: page } },
            { upsert: true, new: true }
        );

        res.status(201).json({ pageId, title: page.title });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get a single page's strokes
// @route   GET /api/whiteboard/:roomId/pages/:pageId
// @access  Public
const getPage = async (req, res) => {
    try {
        const { roomId, pageId } = req.params;
        const board = await Whiteboard.findOne({ roomId });
        if (!board) return res.status(404).json({ message: 'Room not found' });
        const page = board.pages.find(p => p.pageId === pageId);
        if (!page) return res.status(404).json({ message: 'Page not found' });
        res.json({ pageId: page.pageId, title: page.title, strokes: page.strokes || [], image: page.image || null });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete a page from a room
// @route   DELETE /api/whiteboard/:roomId/pages/:pageId
// @access  Public
const deletePage = async (req, res) => {
    try {
        const { roomId, pageId } = req.params;
        const board = await Whiteboard.findOne({ roomId });
        if (!board) return res.status(404).json({ message: 'Room not found' });

        const pageIndex = board.pages.findIndex(p => p.pageId === pageId);
        if (pageIndex === -1) return res.status(404).json({ message: 'Page not found' });

        board.pages.splice(pageIndex, 1);
        await board.save();

        res.json({ message: 'Page deleted', pageId });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { listPages, createPage, getPage, deletePage };
