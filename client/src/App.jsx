import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import DebatePage from './pages/DebatePage';
import CreateDebatePage from './pages/CreateDebatePage';
import NewsPage from './pages/NewsPage';
import Layout from './components/Layout';
import useDebateStore from './stores/debateStore';

function App() {
    const connectSocket = useDebateStore(state => state.connectSocket);

    useEffect(() => {
        connectSocket();
    }, []);

    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/debate/:id" element={<DebatePage />} />
                    <Route path="/create" element={<CreateDebatePage />} />
                    <Route path="/news" element={<NewsPage />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
