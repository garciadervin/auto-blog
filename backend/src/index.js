import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './config/database.js';
import { initializeArticleJob } from './services/articleJob.js';
import articlesRouter from './routes/articles.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        service: 'auto-generated-blog-backend'
    });
});

app.use('/api/articles', articlesRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
    });
});

// Initialize and start server
async function startServer() {
    try {
        // Initialize database
        await initializeDatabase();

        // Start the server
        app.listen(PORT, () => {
            console.log('');
            console.log('='.repeat(50));
            console.log('🚀 Auto-Generated Blog Backend Server');
            console.log('='.repeat(50));
            console.log(`📡 Server running on port ${PORT}`);
            console.log(`🌐 Health check: http://localhost:${PORT}/health`);
            console.log(`📝 API endpoint: http://localhost:${PORT}/api/articles`);
            console.log('='.repeat(50));
            console.log('');
        });

        // Initialize cron job for daily article generation
        initializeArticleJob();

    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
