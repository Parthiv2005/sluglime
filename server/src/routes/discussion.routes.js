const express = require('express');
const router = express.Router();
const Discussion = require('../models/Discussion');
const Argument = require('../models/Argument');

// Get all discussions
router.get('/', async (req, res) => {
    try {
        const discussions = await Discussion.find().sort({ created_at: -1 });
        res.json(discussions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single discussion with arguments
router.get('/:id', async (req, res) => {
    try {
        const discussion = await Discussion.findById(req.params.id);
        if (!discussion) return res.status(404).json({ message: 'Discussion not found' });

        const discussionArguments = await Argument.find({ discussion_id: req.params.id }).sort({ logical_score: -1 });

        res.json({ discussion, arguments: discussionArguments });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a new discussion
router.post('/', async (req, res) => {
    const { title, description, thumbnail, created_by } = req.body;

    try {
        const newDiscussion = new Discussion({
            title,
            description,
            thumbnail,
            created_by
        });

        const savedDiscussion = await newDiscussion.save();
        res.status(201).json(savedDiscussion);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
