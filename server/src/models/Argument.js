const mongoose = require('mongoose');

const argumentSchema = new mongoose.Schema({
    discussion_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Discussion', required: true },
    side: { type: String, enum: ['for', 'against'], required: true },
    content: { type: String, required: true }, // Markdown supported
    sources: [{
        url: String,
        title: String
    }],
    logical_score: { type: Number, default: 50 }, // 0-100 assigned by AI
    upvotes: { type: Number, default: 0 },
    created_by: { type: String, default: 'User' },
    created_at: { type: Date, default: Date.now },
    ai_analysis: {
        explanation: String,
        boost_factor: Number
    }
});

module.exports = mongoose.model('Argument', argumentSchema);
