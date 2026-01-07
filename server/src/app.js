const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require("socket.io");
const discussionRoutes = require('./routes/discussion.routes');
const argumentRoutes = require('./routes/argument.routes');
const newsRoutes = require('./routes/newsRoutes');
const socketHandler = require('./sockets/socketHandler');

require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for dev, restrict in prod
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Attach IO to request
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Routes
app.use('/api/discussions', discussionRoutes);
app.use('/api/arguments', argumentRoutes);
app.use('/api/news', newsRoutes);

// Socket.io
io.on('connection', (socket) => {
    socketHandler(io, socket);
});

// Database Connection
const startDb = async () => {
    try {
        let mongoUri = process.env.MONGODB_URI;

        if (!mongoUri) {
            console.log('No MONGODB_URI found. Starting in-memory instance...');
            try {
                const { MongoMemoryServer } = require('mongodb-memory-server');
                const mongod = await MongoMemoryServer.create();
                mongoUri = mongod.getUri();
                console.log('In-memory MongoDB started at:', mongoUri);
            } catch (e) {
                console.log('Failed to start in-memory Mongo, trying local default...');
                mongoUri = 'mongodb://localhost:27017/sluglime';
            }
        }

        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('MongoDB connection error:', err);
    }
};

startDb();

// Basic Route
app.get('/', (req, res) => {
    res.send('SlugLime API is running');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = { app, io };
