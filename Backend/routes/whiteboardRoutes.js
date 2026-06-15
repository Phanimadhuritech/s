const express = require('express');
const router = express.Router();
const { listPages, createPage, getPage, deletePage } = require('../controllers/whiteboardController');

// List pages for a room
router.get('/:roomId/pages', listPages);
// Create a new page
router.post('/:roomId/pages', createPage);
// Get a specific page's strokes
router.get('/:roomId/pages/:pageId', getPage);
// Delete a page
router.delete('/:roomId/pages/:pageId', deletePage);

module.exports = router;
