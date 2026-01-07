const Discussion = require('../models/Discussion');
const Argument = require('../models/Argument');

module.exports = (io, socket) => {
    console.log('New client connected:', socket.id);

    // Join a discussion room
    socket.on('join_discussion', (discussionId) => {
        socket.join(discussionId);
        console.log(`Socket ${socket.id} joined discussion ${discussionId}`);
    });

    // Leave a discussion room
    socket.on('leave_discussion', (discussionId) => {
        socket.leave(discussionId);
        console.log(`Socket ${socket.id} left discussion ${discussionId}`);
    });

    // Handle typing indicators (optional)
    socket.on('typing', ({ discussionId, user }) => {
        socket.to(discussionId).emit('user_typing', user);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
};
