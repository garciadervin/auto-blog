import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';

function App() {
    return (
        <Router>
            <div className="app">
                <header className="header">
                    <div className="container">
                        <div className="header-content">
                            <Link to="/" className="logo">
                                AI Blog
                            </Link>
                            <p className="subtitle">Powered by AI • Updated Daily</p>
                        </div>
                    </div>
                </header>

                <main className="main">
                    <div className="container">
                        <Routes>
                            <Route path="/" element={<ArticleList />} />
                            <Route path="/article/:id" element={<ArticleDetail />} />
                        </Routes>
                    </div>
                </main>

                <footer className="footer">
                    <div className="container">
                        <p>© 2025 Auto-Generated Blog • Powered by HuggingFace AI</p>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
