import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useDebateStore from '../stores/debateStore';
import { MessageSquare, Users } from 'lucide-react';

const Homepage = () => {
    const { discussions, fetchDiscussions, isLoading } = useDebateStore();

    useEffect(() => {
        fetchDiscussions();
    }, []);

    if (isLoading) {
        return <div className="flex justify-center items-center h-64 text-gray-400">Loading specific discussions...</div>;
    }

    return (
        <div className="pb-20">
            <header className="mb-12 text-center py-10">
                <h1 className="text-5xl font-extrabold tracking-tight mb-4">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-violet-400 to-accent">
                        SlugLime Debate
                    </span>
                </h1>
                <p className="text-xl text-gray-400">Objective, AI-Arbitrated Discussions</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {discussions.map((discussion) => (
                    <Link
                        key={discussion._id}
                        to={`/debate/${discussion._id}`}
                        className="group glass-card rounded-2xl overflow-hidden block"
                    >
                        <div className="h-48 bg-gray-800/50 relative overflow-hidden">
                            {discussion.thumbnail ? (
                                <img src={discussion.thumbnail} alt={discussion.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 text-gray-600">
                                    <MessageSquare size={48} />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <h2 className="text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors leading-tight">
                                    {discussion.title}
                                </h2>
                            </div>
                        </div>

                        <div className="p-5">
                            <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                                {discussion.description}
                            </p>

                            <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/5 pt-4">
                                <span className="flex items-center gap-1.5">
                                    <Users size={14} className="text-accent" /> {discussion.stats?.participants || 0} active
                                </span>
                                <span>
                                    {new Date(discussion.created_at).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Create Topic Button */}
            <div className="fixed bottom-8 right-8 z-40">
                <Link to="/create" className="bg-accent hover:bg-accent-hover text-white w-14 h-14 rounded-full shadow-lg shadow-accent/20 transition-all hover:scale-110 flex items-center justify-center">
                    <span className="text-3xl font-light pb-1">+</span>
                </Link>
            </div>
        </div>
    );
};

export default Homepage;
