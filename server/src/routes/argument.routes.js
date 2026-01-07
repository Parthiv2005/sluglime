const express = require('express');
const router = express.Router();
const Argument = require('../models/Argument');
const Discussion = require('../models/Discussion');
const aiEngine = require('../services/ai/aiEngine');

// Post a new argument
router.post('/', async (req, res) => {
    const { discussion_id, side, content, sources, created_by } = req.body;

    try {
        // 1. AI Analysis
        const analysis = await aiEngine.scoreArgument(content, sources);

        // 2. Create Argument
        const newArgument = new Argument({
            discussion_id,
            side,
            content,
            sources,
            created_by,
            logical_score: analysis.logical_score,
            ai_analysis: {
                explanation: analysis.explanation,
                boost_factor: analysis.boost_factor
            }
        });

        const savedArgument = await newArgument.save();

        // 3. Update Discussion Stats
        await Discussion.findByIdAndUpdate(discussion_id, {
            $inc: { 'stats.argumentsCount': 1 }
        });

        // 4. Broadcast via Socket.IO
        if (req.io) {
            req.io.to(discussion_id).emit('new_argument', savedArgument);
        }

        res.status(201).json(savedArgument);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

// Upvote an argument
router.post('/:id/upvote', async (req, res) => {
    try {
        const argument = await Argument.findByIdAndUpdate(
            req.params.id,
            { $inc: { upvotes: 1 } },
            { new: true }
        );

        if (req.io) {
            req.io.to(argument.discussion_id.toString()).emit('argument_upvoted', {
                id: argument._id,
                upvotes: argument.upvotes
            });
        }

        res.json(argument);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
