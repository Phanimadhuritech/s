const Whiteboard = require('../models/Whiteboard');

const setupWhiteboardSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`User connected to whiteboard: ${socket.id}`);

    // Join a specific whiteboard collaboration page within a room
    // payload: { roomId, pageId }
    socket.on('join-room', async (payload) => {
      const { roomId, pageId } = typeof payload === 'string' ? { roomId: payload, pageId: null } : payload || {};
      if (!roomId) return;

      socket.join(roomId);
      const socketPageRoom = pageId ? `${roomId}:${pageId}` : roomId;
      socket.join(socketPageRoom);
      console.log(`User ${socket.id} joined room: ${roomId}${pageId ? ` and page room ${socketPageRoom}` : ''}`);

      // Send existing saved strokes for the page to the newly joined user
      try {
        if (pageId) {
          const board = await Whiteboard.findOne({ roomId });
          const page = board && board.pages ? board.pages.find(p => p.pageId === pageId) : null;
          if (page && page.strokes && page.strokes.length) {
            socket.emit('load-whiteboard', { strokes: page.strokes });
          }
        }
      } catch (err) {
        console.error('Error loading whiteboard page:', err.message || err);
      }
    });

    // Handle chat messages for the room
    socket.on('chat-message', (payload) => {
      try {
        const { roomId, content, sender } = payload || {};
        if (!roomId || !content) return;
        const chatEvent = {
          roomId,
          content,
          sender: sender || 'Student',
          timestamp: new Date().toISOString(),
        };
        socket.to(roomId).emit('chat-message', chatEvent);
      } catch (err) {
        console.error('Failed to broadcast chat message:', err.message || err);
      }
    });

    // Handle real-time drawing data
    socket.on('drawing', async (data) => {
      // data must include roomId and pageId
      const { roomId, pageId } = data;
      const socketRoom = pageId ? `${roomId}:${pageId}` : roomId;
      // Broadcast the drawing coordinates to everyone else in the page room
      socket.to(socketRoom).emit('drawing', data);

      // Persist the stroke to DB under the correct page
      try {
        const board = await Whiteboard.findOne({ roomId });
        if (!board) {
          // create board with this page and stroke
          await Whiteboard.create({ roomId, pages: [{ pageId, strokes: [data] }] });
        } else {
          const page = board.pages.find(p => p.pageId === pageId);
          if (page) {
            page.strokes.push(data);
            await board.save();
          } else {
            board.pages.push({ pageId, strokes: [data] });
            await board.save();
          }
        }
      } catch (err) {
        console.error('Failed to persist whiteboard stroke:', err.message || err);
      }
    });

    // Handle leaving a page room when the user switches pages
    socket.on('leave-room', (payload) => {
      const { roomId, pageId } = typeof payload === 'string' ? { roomId: payload, pageId: null } : payload || {};
      const socketRoom = pageId ? `${roomId}:${pageId}` : roomId;
      socket.leave(socketRoom);
      console.log(`User ${socket.id} left room: ${socketRoom}`);
    });

    // Handle clearing the canvas for everyone in the room
    // clear-canvas payload: { roomId, pageId }
    socket.on('clear-canvas', async (payload) => {
      const { roomId, pageId } = typeof payload === 'string' ? { roomId: payload, pageId: null } : payload || {};
      const socketRoom = pageId ? `${roomId}:${pageId}` : roomId;
      socket.to(socketRoom).emit('clear-canvas');

      // Remove saved strokes for this page
      try {
        if (!pageId) return;
        const board = await Whiteboard.findOne({ roomId });
        if (!board) return;
        const page = board.pages.find(p => p.pageId === pageId);
        if (page) {
          page.strokes = [];
          await board.save();
        }
      } catch (err) {
        console.error('Failed to clear whiteboard page in DB:', err.message || err);
      }
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected from whiteboard: ${socket.id}`);
    });
  });
};

module.exports = setupWhiteboardSocket;
