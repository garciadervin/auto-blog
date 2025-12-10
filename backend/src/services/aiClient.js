import { HfInference } from '@huggingface/inference';
import dotenv from 'dotenv';

dotenv.config();

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

// Model to use for text generation
const MODEL = 'openai/gpt-oss-20b';

// Generate a blog article title
export async function generateArticleTitle() {
    const prompts = [
        'Write a creative blog post title about technology:',
        'Write an interesting blog post title about science:',
        'Write an engaging blog post title about innovation:',
        'Write a compelling blog post title about the future:',
        'Write a catchy blog post title about artificial intelligence:',
        'Write a thought-provoking blog post title about programming:',
    ];

    const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

    try {
        const response = await hf.textGeneration({
            model: MODEL,
            inputs: randomPrompt,
            parameters: {
                max_new_tokens: 50,
                temperature: 0.8,
                top_p: 0.9,
                return_full_text: false,
            },
        });

        // Extract and clean the title
        let title = response.generated_text.trim();

        // Remove quotes if present
        title = title.replace(/^["']|["']$/g, '');

        // Take only the first line
        title = title.split('\n')[0];

        // Limit length
        if (title.length > 200) {
            title = title.substring(0, 200).trim() + '...';
        }

        return title || 'Untitled Article';
    } catch (error) {
        console.error('Error generating title:', error);
        // Fallback title
        return `Tech Insights - ${new Date().toLocaleDateString()}`;
    }
}

// Generate blog article content
export async function generateArticleContent(title) {
    const prompt = `Write a detailed blog post about: "${title}"\n\nArticle:\n`;

    try {
        const response = await hf.textGeneration({
            model: MODEL,
            inputs: prompt,
            parameters: {
                max_new_tokens: 800,
                temperature: 0.7,
                top_p: 0.9,
                return_full_text: false,
            },
        });

        let content = response.generated_text.trim();

        // Clean up the content
        if (content.length < 100) {
            // If content is too short, add a fallback
            content += '\n\nThis article explores various aspects of the topic, providing insights and perspectives that help readers understand the subject matter better.';
        }

        return content;
    } catch (error) {
        console.error('Error generating content:', error);
        // Fallback content
        return `This is an auto-generated article about "${title}". The article explores various aspects of this topic, providing insights and analysis for readers interested in learning more about this subject.`;
    }
}

// Generate a complete article (title + content)
export async function generateCompleteArticle() {
    console.log('🤖 Generating article with AI...');

    const title = await generateArticleTitle();
    console.log(`📝 Generated title: "${title}"`);

    const content = await generateArticleContent(title);
    console.log(`✅ Generated content (${content.length} characters)`);

    return { title, content };
}
