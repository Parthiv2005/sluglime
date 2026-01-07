import React from 'react';
import { ArrowBigUp } from 'lucide-react';

const ArgumentCard = ({ argument, onUpvote }) => {
    const { content, sources, logical_score, upvotes, ai_analysis } = argument;

    // Color logic based on score
    const getScoreColor = (score) => {
        if (score >= 80) return 'bg-green-500/20 text-green-300 border-green-500/30';
        if (score >= 50) return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
        return 'bg-red-500/20 text-red-300 border-red-500/30';
    };

    return (
        <div className="glass-card rounded-xl p-4 mb-3">
            {/* AI Score Badge */}
            <div className="flex justify-between items-start mb-2">
                <div className={`px-2 py-0.5 rounded text-xs font-bold border ${getScoreColor(logical_score)}`}>
                    Logic Score: {logical_score}
                </div>
                <span className="text-xs text-gray-500">
                    {new Date(argument.created_at).toLocaleTimeString()}
                </span>
            </div>

            {/* Content */}
            <div className="prose prose-sm prose-invert mb-3 max-w-none text-gray-200">
                <p>{content}</p>
            </div>

            {/* Sources */}
            {sources && sources.length > 0 && (
                <div className="mb-3 bg-black/20 p-2 rounded-lg">
                    <p className="text-xs font-semibold text-gray-400 mb-1">Sources:</p>
                    <ul className="space-y-1">
                        {sources.map((src, idx) => (
                            <li key={idx}>
                                <a
                                    href={src.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1"
                                >
                                    📄 {src.title || new URL(src.url).hostname}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Footer: AI Explanation & Upvotes */}
            <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2">
                <div className="text-xs text-gray-400 italic max-w-[80%]">
                    🤖 AI: {ai_analysis?.explanation || "Analyzed."}
                </div>

                <button
                    onClick={onUpvote}
                    className="flex items-center gap-1 text-gray-400 hover:text-accent transition-colors"
                >
                    <ArrowBigUp size={20} />
                    <span className="font-medium">{upvotes}</span>
                </button>
            </div>
        </div>
    );
};

export default ArgumentCard;
