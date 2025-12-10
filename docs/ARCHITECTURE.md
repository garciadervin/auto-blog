# Auto-Generated Blog Architecture

## System Overview

The Auto-Generated Blog is a full-stack application that automatically generates blog articles using AI. The system consists of three main components: a React frontend, a Node.js backend API, and a PostgreSQL database.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
    end
    
    subgraph "Frontend - React"
        Nginx[Nginx Server]
        React[React SPA]
    end
    
    subgraph "Backend - Node.js"
        Express[Express API]
        Cron[Node-Cron Scheduler]
        AI[HuggingFace Client]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL)]
    end
    
    subgraph "External Services"
        HF[HuggingFace API<br/>openai/gpt-oss-20b]
    end
    
    Browser --> Nginx
    Nginx --> React
    React --> Express
    Express --> DB
    Cron --> AI
    AI --> HF
    AI --> Express
    Express --> DB
    
    style Browser fill:#667eea
    style React fill:#764ba2
    style Express fill:#f093fb
    style DB fill:#4facfe
    style HF fill:#43e97b
```

## Component Details

### Frontend (React + Vite)

**Technology Stack:**
- React 18
- Vite (build tool)
- React Router DOM (routing)
- Axios (HTTP client)
- Nginx (production server)

**Key Features:**
- Article list view with card-based layout
- Article detail view with full content
- Responsive design (mobile & desktop)
- Modern dark theme with gradients
- Client-side routing

**Files:**
- `src/pages/ArticleList.jsx` - Main article listing page
- `src/pages/ArticleDetail.jsx` - Individual article view
- `src/api/client.js` - API communication layer
- `src/index.css` - Global styles and design system

### Backend (Node.js + Express)

**Technology Stack:**
- Node.js 20
- Express.js (web framework)
- node-cron (task scheduling)
- @huggingface/inference (AI integration)
- pg (PostgreSQL client)

**Key Features:**
- RESTful API for articles
- AI-powered article generation
- Automated daily scheduling
- Database connection pooling
- Health check endpoint

**API Endpoints:**
- `GET /health` - Health check
- `GET /api/articles` - List all articles
- `GET /api/articles/:id` - Get single article
- `POST /api/articles/generate` - Manual article generation

**Files:**
- `src/index.js` - Main server entry point
- `src/routes/articles.js` - Article routes
- `src/models/Article.js` - Database model
- `src/services/aiClient.js` - HuggingFace integration
- `src/services/articleJob.js` - Cron job scheduler
- `src/config/database.js` - Database configuration

### Database (PostgreSQL)

**Schema:**

```sql
CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_articles_created_at ON articles(created_at DESC);
```

**Features:**
- Auto-incrementing ID
- Timestamp tracking
- Indexed for fast sorting by date

### AI Integration (HuggingFace)

**Model:** `openai/gpt-oss-20b`

**Workflow:**
1. Generate article title using AI
2. Generate article content based on title
3. Save to database
4. Repeat daily via cron job

**Configuration:**
- Temperature: 0.7-0.8 (balanced creativity)
- Max tokens: 800 for content, 50 for title
- Top-p: 0.9 (nucleus sampling)

## Data Flow

### Article Generation Flow

```mermaid
sequenceDiagram
    participant Cron as Cron Job
    participant AI as AI Client
    participant HF as HuggingFace API
    participant DB as PostgreSQL
    
    Cron->>AI: Trigger daily generation
    AI->>HF: Request article title
    HF-->>AI: Return generated title
    AI->>HF: Request article content
    HF-->>AI: Return generated content
    AI->>DB: Save article
    DB-->>AI: Confirm saved
    AI-->>Cron: Generation complete
```

### User Request Flow

```mermaid
sequenceDiagram
    participant User as User Browser
    participant FE as React Frontend
    participant BE as Express Backend
    participant DB as PostgreSQL
    
    User->>FE: Visit homepage
    FE->>BE: GET /api/articles
    BE->>DB: SELECT * FROM articles
    DB-->>BE: Return articles
    BE-->>FE: JSON response
    FE-->>User: Display article list
    
    User->>FE: Click article
    FE->>BE: GET /api/articles/:id
    BE->>DB: SELECT WHERE id = :id
    DB-->>BE: Return article
    BE-->>FE: JSON response
    FE-->>User: Display full article
```

## Deployment Architecture

### Local Development (Docker Compose)

```
┌─────────────────────────────────────────┐
│         Docker Compose Network          │
│                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────┐ │
│  │ Frontend │  │ Backend  │  │  DB  │ │
│  │  :80     │  │  :3000   │  │ :5432│ │
│  └──────────┘  └──────────┘  └──────┘ │
└─────────────────────────────────────────┘
```

### AWS Production Deployment

```
┌─────────────┐
│   GitHub    │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌─────────────┐
│  CodeBuild  │────▶│     ECR     │
└─────────────┘     └──────┬──────┘
                           │
                           ▼
                    ┌─────────────┐
                    │     EC2     │
                    │             │
                    │ ┌─────────┐ │
                    │ │Frontend │ │
                    │ │Backend  │ │
                    │ │Database │ │
                    │ └─────────┘ │
                    └─────────────┘
```

## Environment Variables

### Backend
- `DB_HOST` - PostgreSQL host
- `DB_PORT` - PostgreSQL port
- `DB_USER` - Database username
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name
- `PORT` - Server port
- `NODE_ENV` - Environment (development/production)
- `HUGGINGFACE_API_KEY` - HuggingFace API key
- `ARTICLE_GENERATION_SCHEDULE` - Cron schedule

### Frontend
- `VITE_API_URL` - Backend API URL

## Scaling Considerations

### Current Architecture
- Single EC2 instance
- All services on one machine
- Suitable for low-medium traffic

### Future Improvements
1. **Horizontal Scaling**
   - Multiple backend instances behind load balancer
   - Separate database server (RDS)
   - CDN for frontend static assets

2. **Performance**
   - Redis caching layer
   - Database read replicas
   - Image optimization

3. **Reliability**
   - Multi-AZ deployment
   - Automated backups
   - Health monitoring with CloudWatch

4. **Security**
   - HTTPS with SSL/TLS
   - API rate limiting
   - WAF for DDoS protection

## Technology Choices

### Why React?
- Component-based architecture
- Large ecosystem
- Fast development with Vite
- Excellent developer experience

### Why Node.js?
- JavaScript full-stack
- Non-blocking I/O for API
- Great for real-time features
- Easy Docker deployment

### Why PostgreSQL?
- Reliable and mature
- ACID compliance
- Good performance
- Free and open-source

### Why Docker?
- Consistent environments
- Easy deployment
- Isolated services
- Portable across platforms

### Why HuggingFace?
- Free tier available
- Easy API integration
- Good model selection
- No vendor lock-in

## Monitoring and Logging

### Application Logs
- Backend: Console logs via Docker
- Frontend: Nginx access logs
- Database: PostgreSQL logs

### Health Checks
- Backend: `/health` endpoint
- Frontend: Nginx status
- Database: `pg_isready` command

### Metrics to Monitor
- API response times
- Article generation success rate
- Database connection pool usage
- Memory and CPU usage
- Disk space

## Backup Strategy

### Database Backups
- Daily automated backups
- Point-in-time recovery
- Backup retention: 7 days

### Code Backups
- Git version control
- GitHub repository
- Tagged releases

## Security Measures

1. **Environment Variables**: Sensitive data not in code
2. **Docker User**: Non-root user in containers
3. **Network Isolation**: Docker network segmentation
4. **Input Validation**: API request validation
5. **CORS**: Configured for specific origins
6. **Health Checks**: Monitor service availability

## Performance Characteristics

### Expected Performance
- **API Response Time**: < 100ms for article list
- **Article Generation**: 10-30 seconds
- **Page Load Time**: < 2 seconds
- **Database Queries**: < 50ms

### Resource Usage
- **Backend**: ~100MB RAM
- **Frontend**: ~50MB RAM (nginx)
- **Database**: ~200MB RAM
- **Total**: ~350MB RAM (fits in t2.micro)

## Maintenance Tasks

### Daily
- Monitor cron job execution
- Check article generation logs

### Weekly
- Review error logs
- Check disk space usage
- Verify backups

### Monthly
- Update dependencies
- Security patches
- Performance review
