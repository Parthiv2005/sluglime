import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useDebateStore from '../stores/debateStore';

const CreateDebatePage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await fetch('http://localhost:5000/api/discussions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    description,
                    created_by: 'User',
                    thumbnail: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop' // default mock image
                })
            });

            if (response.ok) {
                navigate('/');
            } else {
                alert('Failed to create topic');
            }
        } catch (err) {
            alert(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="glass-card p-8 rounded-2xl w-full max-w-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-accent" />

                <h1 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    Start a New Debate
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Topic</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-accent/50 focus:border-accent/50 outline-none transition-all"
                            placeholder="e.g. Is Nuclear Energy Sustainable?"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-accent/50 focus:border-accent/50 outline-none transition-all"
                            placeholder="Provide context for the discussion..."
                            rows={4}
                            required
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="flex-1 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 py-3 bg-accent hover:bg-accent-hover text-white rounded-lg transition-all transform hover:scale-[1.02] shadow-lg shadow-accent/25 disabled:opacity-50 disabled:hover:scale-100 font-bold"
                        >
                            {isSubmitting ? 'Creating...' : 'Create Debate'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateDebatePage;
