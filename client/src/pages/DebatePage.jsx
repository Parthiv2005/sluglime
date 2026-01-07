import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import useDebateStore from '../stores/debateStore';
import ArgumentCard from '../components/ArgumentCard';
import ArgumentComposer from '../components/ArgumentComposer';
import { ArrowLeft } from 'lucide-react';

const DebatePage = () => {
    const { id } = useParams();
    const {
        activeDiscussion,
        arguments: { for: forArgs, against: againstArgs },
        fetchDiscussionDetails,
        isLoading,
        leaveDiscussion
    } = useDebateStore();

    useEffect(() => {
        fetchDiscussionDetails(id);
        return () => leaveDiscussion();
    }, [id]);

    if (isLoading || !activeDiscussion) {
        return <div className="flex justify-center items-center h-screen">Loading debate...</div>;
    }

    return (
        <div className="h-[calc(100vh-80px)] flex flex-col overflow-hidden rounded-2xl glass border border-white/5 mx-auto max-w-7xl w-full mb-8">
            {/* Header */}
            <header className="px-6 py-4 flex items-center justify-between z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <Link to="/" className="p-2 hover:bg-white/10 rounded-full transition-colors text-white">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold text-white leading-tight">{activeDiscussion.title}</h1>
                        <p className="text-xs text-gray-400">Live Debate • AI Arbitrated</p>
                    </div>
                </div>
            </header>

            {/* Main Split Interface */}
            <div className="flex-1 flex overflow-hidden">

                {/* FOR Panel */}
                <div className="flex-1 flex flex-col border-r border-white/5 bg-blue-900/5 relative group">
                    <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                    <div className="p-3 bg-blue-900/20 border-b border-blue-500/10 text-center font-bold text-blue-300 backdrop-blur-sm relative z-10">
                        AGREE (FOR)
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar relative z-10">
                        {forArgs.length === 0 ? (
                            <div className="text-center text-gray-500 mt-20 italic">No arguments yet.<br />Be the first to agree!</div>
                        ) : (
                            forArgs.map(arg => (
                                <ArgumentCard key={arg._id} argument={arg} onUpvote={() => { }} />
                            ))
                        )}
                    </div>

                    <ArgumentComposer discussionId={activeDiscussion._id} side="for" />
                </div>

                {/* AGAINST Panel */}
                <div className="flex-1 flex flex-col bg-red-900/5 relative">
                    <div className="absolute inset-0 bg-red-500/5 pointer-events-none" />
                    <div className="p-3 bg-red-900/20 border-b border-red-500/10 text-center font-bold text-red-300 backdrop-blur-sm relative z-10">
                        DISAGREE (AGAINST)
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 custom-scrollbar relative z-10">
                        {againstArgs.length === 0 ? (
                            <div className="text-center text-gray-500 mt-20 italic">No arguments yet.<br />Challenge this view!</div>
                        ) : (
                            againstArgs.map(arg => (
                                <ArgumentCard key={arg._id} argument={arg} onUpvote={() => { }} />
                            ))
                        )}
                    </div>

                    <ArgumentComposer discussionId={activeDiscussion._id} side="against" />
                </div>

            </div>
        </div>
    );
};

export default DebatePage;
