import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-dark-950 to-black text-gray-100 font-sans selection:bg-accent selection:text-white">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 glass border-b border-white/5">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity">
                        <span className="text-white">Slug</span>
                        <span className="text-accent">Lime</span>
                    </Link>

                    <div className="flex items-center space-x-6">
                        <Link to="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                            Explore
                        </Link>
                        <Link to="/news" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                            News
                        </Link>
                        <Link to="/create" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                            New Debate
                        </Link>
                        {/* Avatar Placeholder */}
                        <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xs font-bold border border-accent/20">
                            AI
                        </div>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-4 py-8 flex-grow">
                {children}
            </main>

            {/* Simple Footer */}
            <footer className="border-t border-white/5 py-8 mt-10">
                <div className="container mx-auto px-4 text-center text-gray-600 text-xs">
                    © {new Date().getFullYear()} SlugLime Debate. Powered by Agentic AI.
                </div>
            </footer>
        </div>
    );
};

export default Layout;
