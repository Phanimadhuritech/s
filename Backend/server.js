require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const setupWhiteboardSocket = require('./sockets/whiteboardSocket');

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);

// Setup Socket.io with CORS
const io = new Server(server, {
  cors: {
    origin: '*', // Allowing all origins for development
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  console.log('REQUEST', req.method, req.path);
  next();
});

// Serve uploaded files from local storage
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/resources', require('./routes/resourceRoutes'));
app.use('/api/forum', require('./routes/forumRoutes'));
app.use('/api/votes', require('./routes/voteRoutes'));
app.use('/api/whiteboard', require('./routes/whiteboardRoutes'));

// Initialize Socket.io logic for real-time whiteboards
setupWhiteboardSocket(io);

// Root route for sanity check
app.get('/', (req, res) => {
  res.send('Collaborative Study Vault API is running...');
});

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;

// Start server with a retry on EADDRINUSE to avoid nodemon crashes when port is busy
const startServer = (port, triedPorts = new Set()) => {
  if (triedPorts.has(port)) return;
  triedPorts.add(port);

  server.listen(port, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${port}`);
  });

  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is in use, attempting port ${port + 1}...`);
      // Remove existing listeners to avoid duplicate handlers on nodemon restarts
      server.removeAllListeners('error');
      try {
        startServer(port + 1, triedPorts);
      } catch (e) {
        console.error('Failed to start server on alternate port:', e.message || e);
        process.exit(1);
      }
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });
};

startServer(PORT);
