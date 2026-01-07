const Parser = require('rss-parser');
const feedsData = require('../data/feeds.json');

const parser = new Parser({
    customFields: {
        item: [
            ['media:content', 'mediaContent'],
            ['media:thumbnail', 'mediaThumbnail'],
            ['enclosure', 'enclosure'],
            ['image', 'image'],
        ]
    }
});

class NewsService {
    constructor() {
        this.feeds = feedsData;
    }

    getSources() {
        return Object.keys(this.feeds).map(key => ({
            id: key,
            bias: this.feeds[key].bias,
            categories: Object.keys(this.feeds[key].feeds)
        }));
    }

    async getFeed(sourceId, categoryId) {
        const source = this.feeds[sourceId];
        if (!source) throw new Error('Source not found');

        const feedUrl = source.feeds[categoryId];
        if (!feedUrl) throw new Error('Category not found for this source');

        try {
            const feed = await parser.parseURL(feedUrl);
            return {
                title: feed.title,
                description: feed.description,
                items: feed.items.map(item => {
                    // Extract image from various possible RSS fields
                    let imageUrl = null;

                    if (item.mediaContent && item.mediaContent.$ && item.mediaContent.$.url) {
                        imageUrl = item.mediaContent.$.url;
                    } else if (item.mediaThumbnail && item.mediaThumbnail.$ && item.mediaThumbnail.$.url) {
                        imageUrl = item.mediaThumbnail.$.url;
                    } else if (item.enclosure && item.enclosure.url) {
                        imageUrl = item.enclosure.url;
                    } else if (item.image && item.image.url) {
                        imageUrl = item.image.url;
                    } else if (item['content:encoded']) {
                        // Try to extract img src from content
                        const match = item['content:encoded'].match(/src="([^"]+)"/);
                        if (match) imageUrl = match[1];
                    }

                    return {
                        title: item.title,
                        link: item.link,
                        pubDate: item.pubDate,
                        content: item.content,
                        contentSnippet: item.contentSnippet,
                        imageUrl: imageUrl,
                        source: sourceId,
                        bias: source.bias
                    };
                })
            };
        } catch (error) {
            console.error(`Error fetching feed ${sourceId}/${categoryId}:`, error.message);
            throw new Error(`Failed to fetch feed: ${error.message}`);
        }
    }

    // Helper to get multiple feeds (e.g., all 'tech' news)
    async getCategoryFeeds(category) {
        const sources = Object.keys(this.feeds);
        const promises = [];

        for (const sourceId of sources) {
            if (this.feeds[sourceId].feeds[category]) {
                promises.push(
                    this.getFeed(sourceId, category)
                        .then(res => res.items)
                        .catch(err => [])
                );
            }
        }

        const results = await Promise.all(promises);
        // Flatten and sort by date could be done here, but let's just return flat list
        return results.flat().sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
    }
}

module.exports = new NewsService();
