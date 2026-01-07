import React, { useState } from 'react';
import useDebateStore from '../stores/debateStore';

const ArgumentComposer = ({ discussionId, side }) => {
    const [content, setContent] = useState('');
    const [sources, setSources] = useState([{ url: '', title: '' }]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const postArgument = useDebateStore(state => state.postArgument);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setIsSubmitting(true);
        try {
            const validSources = sources.filter(s => s.url.trim() !== '');

            await postArgument({
                discussion_id: discussionId,
                side,
                content,
                sources: validSources,
                created_by: 'User' // TODO: meaningful user
            });

            setContent('');
            setSources([{ url: '', title: '' }]);
        } catch (err) {
            alert('Failed to post argument: ' + err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const addSourceField = () => {
        if (sources.length < 3) setSources([...sources, { url: '', title: '' }]);
    };

    const updateSource = (index, field, value) => {
        const newSources = [...sources];
        newSources[index][field] = value;
        setSources(newSources);
    };

    return (
        <div className="glass border-t border-white/5 p-4 sticky bottom-0 z-10 backdrop-blur-xl">
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={`Add your argument for ${side.toUpperCase()}...`}
                        className="w-full p-3 bg-black/20 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-accent/50 outline-none resize-none transition-all"
                        rows={3}
                    />
                </div>

                {/* Source Inputs */}
                <div className="space-y-2 mb-3">
                    {sources.map((src, idx) => (
                        <div key={idx} className="flex gap-2">
                            <input
                                type="text"
                                value={src.url}
                                onChange={(e) => updateSource(idx, 'url', e.target.value)}
                                placeholder="Source URL"
                                className="flex-1 p-2 bg-black/20 border border-white/10 rounded-md text-xs text-white placeholder-gray-600 focus:border-accent/50 outline-none"
                            />
                        </div>
                    ))}
                    {sources.length < 3 && (
                        <button type="button" onClick={addSourceField} className="text-xs text-accent hover:text-accent-hover hover:underline">
                            + Add Source
                        </button>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-2.5 rounded-lg text-white text-sm font-bold shadow-lg transition-all transform active:scale-95 ${side === 'for'
                            ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/20'
                            : 'bg-red-600 hover:bg-red-500 shadow-red-900/20'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    {isSubmitting ? 'Analyzing Logic...' : 'Post Argument'}
                </button>
            </form>
        </div>
    );
};

export default ArgumentComposer;
