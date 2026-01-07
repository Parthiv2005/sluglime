const mongoose = require('mongoose');

const discussionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    thumbnail: { type: String }, // URL to image
    created_by: { type: String, default: 'Anonymous' },
    created_at: { type: Date, default: Date.now },
    stats: {
        participants: { type: Number, default: 0 },
        argumentsCount: { type: Number, default: 0 }
    }
});

module.exports = mongoose.model('Discussion', discussionSchema);
