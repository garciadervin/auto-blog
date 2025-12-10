import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { articlesAPI } from '../api/client';

function ArticleDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadArticle();
    }, [id]);

    const loadArticle = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await articlesAPI.getById(id);
            setArticle(response.data);
        } catch (err) {
            console.error('Error loading article:', err);
            if (err.response?.status === 404) {
                setError('Article not found.');
            } else {
                setError('Failed to load article. Please try again later.');
            }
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
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading article...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error">
                <h2>⚠️ Error</h2>
                <p>{error}</p>
                <Link to="/" className="back-button" style={{ marginTop: '1rem' }}>
                    ← Back to Articles
                </Link>
            </div>
        );
    }

    if (!article) {
        return null;
    }

    return (
        <div className="article-detail">
            <Link to="/" className="back-button">
                <span>←</span>
                <span>Back to Articles</span>
            </Link>

            <article>
                <header className="article-header">
                    <h1 className="article-title">{article.title}</h1>
                    <div className="article-meta">
                        <span>📅 {formatDate(article.created_at)}</span>
                        <span>•</span>
                        <span>🤖 AI Generated</span>
                    </div>
                </header>

                <div className="article-content">
                    {article.content}
                </div>
            </article>
        </div>
    );
}

export default ArticleDetail;
