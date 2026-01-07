const mongoose = require('mongoose');

const sourceSchema = new mongoose.Schema({
    url: { type: String, required: true },
    title: { type: String },
    phase: { type: Number, enum: [1, 2, 3], default: 3 }, // 1=Direct, 2=Secondary, 3=Contextual
    summary: { type: String },
    credibility_score: { type: Number, default: 50 },
    first_seen: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Source', sourceSchema);
