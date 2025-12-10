import cron from 'node-cron';
import Article from '../models/Article.js';
import { generateCompleteArticle } from './aiClient.js';
import dotenv from 'dotenv';

dotenv.config();

// Default: Run daily at midnight (00:00)
const SCHEDULE = process.env.ARTICLE_GENERATION_SCHEDULE || '0 0 * * *';

// Generate and save a new article
export async function generateAndSaveArticle() {
    try {
        console.log('\n🚀 Starting automated article generation...');

        const { title, content } = await generateCompleteArticle();

        const article = await Article.create(title, content);

        console.log(`✅ Article created successfully!`);
        console.log(`   ID: ${article.id}`);
        console.log(`   Title: ${article.title}`);
        console.log(`   Created: ${article.created_at}`);
        console.log('');

        return article;
    } catch (error) {
        console.error('❌ Error generating article:', error);
        throw error;
    }
}

// Initialize the cron job
export function initializeArticleJob() {
    console.log(`⏰ Scheduling daily article generation: ${SCHEDULE}`);

    // Schedule the job
    cron.schedule(SCHEDULE, async () => {
        console.log(`\n⏰ Cron job triggered at ${new Date().toISOString()}`);
        await generateAndSaveArticle();
    });

    console.log('✅ Article generation job scheduled successfully');
}
