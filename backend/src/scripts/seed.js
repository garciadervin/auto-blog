import { initializeDatabase } from '../config/database.js';
import Article from '../models/Article.js';
import { generateCompleteArticle } from '../services/aiClient.js';
import pool from '../config/database.js';

async function seed() {
    try {
        console.log('🌱 Starting database seeding...\n');

        // Initialize database schema
        await initializeDatabase();

        // Check if articles already exist
        const count = await Article.count();

        if (count >= 3) {
            console.log(`ℹ️  Database already has ${count} articles. Skipping seed.`);
            process.exit(0);
        }

        console.log('📝 Generating 3 initial articles with AI...\n');

        // Generate 3 articles
        for (let i = 1; i <= 3; i++) {
            console.log(`\n--- Article ${i}/3 ---`);

            const { title, content } = await generateCompleteArticle();
            const article = await Article.create(title, content);

            console.log(`✅ Article ${i} created:`);
            console.log(`   ID: ${article.id}`);
            console.log(`   Title: ${article.title}`);
            console.log(`   Length: ${content.length} characters`);

            // Small delay between generations to avoid rate limiting
            if (i < 3) {
                console.log('⏳ Waiting 2 seconds before next generation...');
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }

        console.log('\n✅ Database seeded successfully with 3 articles!');
        console.log('');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    } finally {
        await pool.end();
        process.exit(0);
    }
}

seed();
