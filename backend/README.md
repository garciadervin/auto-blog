# Auto-Generated Blog - Backend

Backend API for the auto-generated blog application with AI-powered article generation.

## Features

- **RESTful API** for blog articles
- **AI-powered article generation** using HuggingFace (openai/gpt-oss-20b)
- **Automated daily article generation** with node-cron
- **PostgreSQL database** for data persistence
- **Docker support** for easy deployment

## Tech Stack

- Node.js 20
- Express.js
- PostgreSQL
- HuggingFace Inference API
- node-cron

## API Endpoints

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-12-10T12:00:00.000Z",
  "service": "auto-generated-blog-backend"
}
```

### GET /api/articles
Get all articles, sorted by newest first

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "title": "Article Title",
      "content": "Article content...",
      "created_at": "2025-12-10T12:00:00.000Z"
    }
  ]
}
```

### GET /api/articles/:id
Get a single article by ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Article Title",
    "content": "Article content...",
    "created_at": "2025-12-10T12:00:00.000Z"
  }
}
```

### POST /api/articles/generate
Manually trigger article generation (for testing)

**Response:**
```json
{
  "success": true,
  "message": "Article generated successfully",
  "data": {
    "id": 4,
    "title": "New Article Title",
    "content": "Generated content...",
    "created_at": "2025-12-10T12:00:00.000Z"
  }
}
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=bloguser
DB_PASSWORD=blogpassword
DB_NAME=blogdb

# Server Configuration
PORT=3000
NODE_ENV=development

# HuggingFace API Configuration
HUGGINGFACE_API_KEY=your_huggingface_api_key_here

# Cron Schedule (default: daily at midnight)
ARTICLE_GENERATION_SCHEDULE=0 0 * * *
```

## Local Development

### Prerequisites
- Node.js 20+
- PostgreSQL 14+

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your configuration

3. Start PostgreSQL and create database:
```bash
createdb blogdb
```

4. Seed the database with 3 initial articles:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Docker

Build and run with Docker:

```bash
docker build -t auto-generated-blog-backend .
docker run -p 3000:3000 --env-file .env auto-generated-blog-backend
```

## Automated Article Generation

The application uses node-cron to automatically generate one new article per day at midnight (00:00).

You can customize the schedule using the `ARTICLE_GENERATION_SCHEDULE` environment variable (cron format).

Examples:
- `0 0 * * *` - Daily at midnight (default)
- `0 12 * * *` - Daily at noon
- `0 */6 * * *` - Every 6 hours

## Database Schema

### articles table

| Column | Type | Description |
|--------|------|-------------|
| id | SERIAL | Primary key |
| title | VARCHAR(500) | Article title |
| content | TEXT | Article content |
| created_at | TIMESTAMP | Creation timestamp |
