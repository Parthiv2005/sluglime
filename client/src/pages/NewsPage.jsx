import React, { useState, useEffect } from 'react';
import { ExternalLink, RefreshCw, Filter } from 'lucide-react';

export default function NewsPage() {
    const [sources, setSources] = useState([]);
    const [selectedSource, setSelectedSource] = useState('ndtv');
    const [selectedCategory, setSelectedCategory] = useState('top_stories');
    const [feedData, setFeedData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch available sources on mount
    useEffect(() => {
        fetch('http://localhost:5000/api/news/sources')
            .then(res => res.json())
            .then(data => {
                setSources(data);
                // Set default if available but stick to state initialization
            })
            .catch(err => {
                console.error("Failed to fetch sources", err);
                setError("Failed to load news sources.");
            });
    }, []);

    // Fetch feed when selection changes
    useEffect(() => {
        if (!selectedSource || !selectedCategory) return;

        const fetchFeed = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`http://localhost:5000/api/news/feed?source=${selectedSource}&category=${selectedCategory}`);
                if (!response.ok) throw new Error('Failed to fetch feed');
                const data = await response.json();
                setFeedData(data);
            } catch (err) {
                console.error("Error fetching feed:", err);
                setError(err.message);
                setFeedData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchFeed();
    }, [selectedSource, selectedCategory]);

    // Helper to get categories for current source
    const currentSourceData = sources.find(s => s.id === selectedSource);
    const availableCategories = currentSourceData ? currentSourceData.categories : [];

    return (
        <div className="space-y-6">
            {/* Header and Filters */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 p-6 glass rounded-2xl border border-white/10">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">News Feed</h1>
                    <p className="text-gray-400 mt-1 text-sm">Real-time updates from global sources</p>
                </div>

                <div className="flex flex-wrap gap-3 items-center">
                    {/* Source Selector */}
                    <div className="flex flex-col gap-1">
                        <label className="text-xs text-gray-500 font-medium ml-1">Source</label>
                        <select
                            value={selectedSource}
                            onChange={(e) => {
                                setSelectedSource(e.target.value);
                                // Reset category to first available or default 'top_stories' if exists
                                const newSrc = sources.find(s => s.id === e.target.value);
                                if (newSrc) {
                                    // try to keep category if it exists, else use first
                                    if (!newSrc.categories.includes(selectedCategory)) {
                                        setSelectedCategory(newSrc.categories[0]);
                                    }
                                }
                            }}
                            className="bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-200 min-w-[140px]"
                        >
                            {sources.map(s => (
                                <option key={s.id} value={s.id}>{s.id.toUpperCase().replace('_', ' ')}</option>
                            ))}
                        </select>
                    </div>

                    {/* Category Selector */}
                    <div className="flex flex-col gap-1">
                        <label className="text-xs text-gray-500 font-medium ml-1">Category</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 text-gray-200 min-w-[140px]"
                        >
                            {availableCategories.map(c => (
                                <option key={c} value={c}>{c.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={() => {
                            // Trigger re-fetch logic slightly hacky but effective
                            const s = selectedSource; setSelectedSource(''); setTimeout(() => setSelectedSource(s), 0);
                        }}
                        className="p-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-xl border border-accent/20 transition-all mt-5"
                        title="Refresh"
                    >
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            {/* Content Area */}
            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="w-8 h-8 md:w-12 md:h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : error ? (
                <div className="p-8 text-center text-red-400 glass rounded-2xl border border-red-500/20">
                    <p>{error}</p>
                    <p className="text-sm mt-2 text-gray-500">Some feeds might be unavailable or blocked by CORS if not proxied correctly.</p>
                </div>
            ) : !feedData ? (
                <div className="p-10 text-center text-gray-500">Select a source to view news.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {feedData.items.map((item, idx) => (
                        <article key={idx} className="group glass rounded-2xl border border-white/5 overflow-hidden hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 flex flex-col h-full">
                            {/* Thumbnail */}
                            {item.imageUrl && (
                                <div className="h-48 overflow-hidden relative bg-gray-900">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        onError={(e) => e.target.style.display = 'none'}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                    <span className="absolute bottom-3 left-3 bg-accent text-black text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                                        {feedData.bias || 'News'}
                                    </span>
                                </div>
                            )}

                            <div className="p-5 flex flex-col flex-grow">
                                <div className="text-gray-500 text-xs mb-2 flex justify-between items-center">
                                    <span>{new Date(item.pubDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                                    {/* Source Badge if needed */}
                                </div>
                                <h2 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-accent transition-colors">
                                    {item.title}
                                </h2>
                                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                                    {item.contentSnippet || item.content}
                                </p>

                                <div className="mt-auto pt-4 border-t border-white/5">
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-sm font-medium text-accent hover:text-white transition-colors gap-1"
                                    >
                                        Read Article <ExternalLink size={14} />
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
