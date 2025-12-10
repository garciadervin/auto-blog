import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articlesAPI } from '../api/client';

function ArticleList() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadArticles();
    }, []);

    const loadArticles = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await articlesAPI.getAll();
            setArticles(response.data || []);
        } catch (err) {
            console.error('Error loading articles:', err);
            setError('Failed to load articles. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const getPreview = (content, maxLength = 200) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength).trim() + '...';
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading articles...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error">
                <h2>⚠️ Error</h2>
                <p>{error}</p>
                <button onClick={loadArticles} style={{ marginTop: '1rem' }}>
                    Try Again
                </button>
            </div>
        );
    }

    if (articles.length === 0) {
        return (
            <div className="empty-state">
                <h2>📝 No Articles Yet</h2>
                <p>Check back soon for AI-generated content!</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="page-title">Latest Articles</h1>
            <p className="page-description">
                Discover our collection of AI-generated articles, automatically created daily.
            </p>

            <div className="articles-grid">
                {articles.map((article) => (
                    <Link
                        key={article.id}
                        to={`/article/${article.id}`}
                        className="article-card"
                    >
                        <div className="article-card-header">
                            <h2 className="article-card-title">{article.title}</h2>
                            <div className="article-card-date">
                                <span>📅</span>
                                <span>{formatDate(article.created_at)}</span>
                            </div>
                        </div>

                        <p className="article-card-preview">
                            {getPreview(article.content)}
                        </p>

                        <div className="article-card-footer">
                            <span className="read-more">
                                Read more <span>→</span>
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default ArticleList;
