const express = require('express');
const router = express.Router();
const newsService = require('../services/newsService');

// Get available sources and categories
router.get('/sources', (req, res) => {
    try {
        const sources = newsService.getSources();
        res.json(sources);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get specific feed
router.get('/feed', async (req, res) => {
    const { source, category } = req.query;
    if (!source || !category) {
        return res.status(400).json({ error: 'Source and category are required' });
    }

    try {
        const feed = await newsService.getFeed(source, category);
        res.json(feed);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get feed by category across all sources
router.get('/category/:category', async (req, res) => {
    try {
        const items = await newsService.getCategoryFeeds(req.params.category);
        res.json(items);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
