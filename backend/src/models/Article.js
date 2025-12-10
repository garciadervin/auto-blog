import pool from '../config/database.js';

class Article {
    // Get all articles, sorted by newest first
    static async findAll() {
        const result = await pool.query(
            'SELECT * FROM articles ORDER BY created_at DESC'
        );
        return result.rows;
    }

    // Get a single article by ID
    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM articles WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    // Create a new article
    static async create(title, content) {
        const result = await pool.query(
            'INSERT INTO articles (title, content) VALUES ($1, $2) RETURNING *',
            [title, content]
        );
        return result.rows[0];
    }

    // Get count of articles
    static async count() {
        const result = await pool.query('SELECT COUNT(*) FROM articles');
        return parseInt(result.rows[0].count);
    }

    // Get latest article
    static async findLatest() {
        const result = await pool.query(
            'SELECT * FROM articles ORDER BY created_at DESC LIMIT 1'
        );
        return result.rows[0];
    }
}

export default Article;
