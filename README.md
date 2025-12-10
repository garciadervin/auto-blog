# Auto-Generated Blog

A full-stack blog application that automatically generates articles daily using AI. Built with React, Node.js, PostgreSQL, and Docker, ready for AWS deployment.

## 🌟 Features

- **AI-Powered Content**: Automatically generates blog articles using HuggingFace's `openai/gpt-oss-20b` model
- **Daily Automation**: Cron job generates one new article every day at midnight
- **Minimalist UI**: Clean, professional design with neutral colors
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **RESTful API**: Clean backend API for article management
- **Dockerized**: Fully containerized for easy deployment
- **AWS Ready**: Complete deployment guide for EC2, ECR, and CodeBuild

## 🏗️ Architecture

```
Frontend (React + Vite) ←→ Backend (Node.js + Express) ←→ Database (PostgreSQL)
                                     ↓
                          HuggingFace API (AI Generation)
```

## 🚀 Quick Start

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- HuggingFace API key

### Local Development with Docker

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Auto-Generated Blog
   ```

2. **Set up environment variables**
   ```bash
   # Create .env file
   cp .env.example .env
   
   # Edit .env and add your HuggingFace API key
   HUGGINGFACE_API_KEY=your_key_here
   ```

3. **Start the application**
   ```bash
   docker-compose up -d
   ```

4. **Seed the database** (first time only)
   ```bash
   docker-compose exec backend npm run seed
   ```

5. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:3000
   - Health Check: http://localhost:3000/health

### Local Development without Docker

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with backend URL
npm run dev
```

## 📁 Project Structure

```
.
├── backend/                 # Node.js backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── models/         # Data models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic (AI, cron)
│   │   ├── scripts/        # Utility scripts (seed)
│   │   └── index.js        # Server entry point
│   ├── Dockerfile
│   └── package.json
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── api/           # API client
│   │   ├── pages/         # Page components
│   │   ├── App.jsx        # Main app
│   │   └── index.css      # Styles
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── infra/                  # AWS infrastructure
│   ├── buildspec.yml      # CodeBuild configuration
│   └── scripts/
│       ├── deploy.sh      # EC2 deployment script
│       └── init-ec2.sh    # EC2 initialization
│
├── docs/                   # Documentation
│   ├── ARCHITECTURE.md    # System architecture
│   └── AWS_DEPLOYMENT.md  # AWS deployment guide
│
├── docker-compose.yml      # Local development setup
└── README.md              # This file
```

## 🔧 Configuration

### Environment Variables

#### Backend (`backend/.env`)
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=bloguser
DB_PASSWORD=blogpassword
DB_NAME=blogdb
PORT=3000
NODE_ENV=development
HUGGINGFACE_API_KEY=your_key_here
ARTICLE_GENERATION_SCHEDULE=0 0 * * *
```

#### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:3000
```

## 📡 API Endpoints

### GET /health
Health check endpoint

### GET /api/articles
Get all articles (sorted by newest first)

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

### GET /api/articles/:id
Get a single article by ID

### POST /api/articles/generate
Manually trigger article generation (for testing)

## 🤖 AI Article Generation

The application uses HuggingFace's Inference API with the `openai/gpt-oss-20b` model to generate articles.

**Generation Process:**
1. AI generates a creative title
2. AI generates detailed content based on the title
3. Article is saved to the database
4. Process repeats daily via cron job

**Customization:**
- Modify prompts in `backend/src/services/aiClient.js`
- Adjust generation parameters (temperature, max_tokens)
- Change schedule in `ARTICLE_GENERATION_SCHEDULE` env var

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild images
docker-compose build

# Seed database
docker-compose exec backend npm run seed

# Access database
docker-compose exec db psql -U bloguser -d blogdb
```

## ☁️ AWS Deployment

Complete deployment guide available in [`docs/AWS_DEPLOYMENT.md`](docs/AWS_DEPLOYMENT.md)

**Quick Overview:**
1. Create ECR repositories for backend and frontend
2. Set up CodeBuild project for CI/CD
3. Launch EC2 instance with proper security groups
4. Run initialization script on EC2
5. Deploy using the deployment script

**AWS Services Used:**
- **EC2**: Application hosting
- **ECR**: Docker image registry
- **CodeBuild**: CI/CD pipeline
- **IAM**: Access management

## 📊 Database Schema

```sql
CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Design Features

- **Minimalist Design**: Clean neutral color palette with grays, whites, and blacks
- **Compact Layout**: Optimized header and footer for better content focus
- **System Fonts**: Native font stack for fast loading and familiar appearance
- **Subtle Interactions**: Smooth hover effects and transitions
- **Professional Typography**: Clear text hierarchy with proper spacing
- **Responsive**: Mobile-first design approach

## 🧪 Testing

### Manual Testing

```bash
# Test backend health
curl http://localhost:3000/health

# Test article listing
curl http://localhost:3000/api/articles

# Test article generation
curl -X POST http://localhost:3000/api/articles/generate
```

### Frontend Testing

Open http://localhost in your browser and verify:
- Article list displays correctly
- Clicking an article shows full content
- Responsive design works on mobile

## 📝 Development Workflow

1. Make changes to code
2. Test locally with Docker Compose
3. Commit and push to GitHub
4. CodeBuild automatically builds images
5. Deploy to EC2 using deployment script

## 🔒 Security

- Environment variables for sensitive data
- Non-root Docker users
- CORS configuration
- Input validation on API
- Health checks for monitoring

## 🚧 Future Improvements

- [ ] Add user authentication
- [ ] Implement article categories/tags
- [ ] Add search functionality
- [ ] Implement article editing
- [ ] Add analytics dashboard
- [ ] Set up HTTPS with SSL/TLS
- [ ] Add automated tests
- [ ] Implement caching with Redis
- [ ] Add rate limiting
- [ ] Set up CloudWatch monitoring

## 📚 Documentation

- [Architecture Documentation](docs/ARCHITECTURE.md)
- [AWS Deployment Guide](docs/AWS_DEPLOYMENT.md)
- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- React Router DOM
- Axios
- CSS3

**Backend:**
- Node.js 20
- Express.js
- PostgreSQL
- node-cron
- HuggingFace Inference API

**DevOps:**
- Docker
- Docker Compose
- AWS EC2
- AWS ECR
- AWS CodeBuild
- Nginx

## 📄 License

MIT

## 🤝 Contributing

This is a technical challenge project. Feel free to fork and modify for your own use.

## 📧 Contact

For questions about this project, please contact the repository owner.

---

**Built with ❤️ using AI-powered automation**
