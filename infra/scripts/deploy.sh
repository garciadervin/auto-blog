#!/bin/bash

# EC2 Deployment Script
# This script pulls the latest Docker images from ECR and restarts the containers

set -e

echo "========================================="
echo "Auto-Generated Blog - Deployment Script"
echo "========================================="

# Configuration
AWS_REGION="${AWS_REGION:-us-east-1}"
AWS_ACCOUNT_ID="${AWS_ACCOUNT_ID}"
ECR_REPOSITORY="auto-generated-blog"

# Check required environment variables
if [ -z "$AWS_ACCOUNT_ID" ]; then
  echo "Error: AWS_ACCOUNT_ID environment variable is not set"
  exit 1
fi

if [ -z "$HUGGINGFACE_API_KEY" ]; then
  echo "Warning: HUGGINGFACE_API_KEY is not set. Backend may fail to start."
fi

# Login to ECR
echo "Logging in to Amazon ECR..."
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

# Pull latest images
echo "Pulling latest Docker images..."
docker pull $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY-backend:latest
docker pull $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY-frontend:latest

# Stop and remove existing containers
echo "Stopping existing containers..."
docker-compose down || true

# Create .env file for docker-compose
echo "Creating environment file..."
cat > .env << EOF
HUGGINGFACE_API_KEY=$HUGGINGFACE_API_KEY
EOF

# Update docker-compose.yml to use ECR images
echo "Updating docker-compose configuration..."
cat > docker-compose.prod.yml << EOF
version: '3.8'

services:
  db:
    image: postgres:14-alpine
    container_name: blog-database
    restart: unless-stopped
    environment:
      POSTGRES_USER: bloguser
      POSTGRES_PASSWORD: blogpassword
      POSTGRES_DB: blogdb
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - blog-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U bloguser -d blogdb"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    image: $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY-backend:latest
    container_name: blog-backend
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      DB_HOST: db
      DB_PORT: 5432
      DB_USER: bloguser
      DB_PASSWORD: blogpassword
      DB_NAME: blogdb
      PORT: 3000
      NODE_ENV: production
      HUGGINGFACE_API_KEY: \${HUGGINGFACE_API_KEY}
      ARTICLE_GENERATION_SCHEDULE: "0 0 * * *"
    depends_on:
      db:
        condition: service_healthy
    networks:
      - blog-network

  frontend:
    image: $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY-frontend:latest
    container_name: blog-frontend
    restart: unless-stopped
    ports:
      - "80:80"
    depends_on:
      - backend
    networks:
      - blog-network

networks:
  blog-network:
    driver: bridge

volumes:
  postgres_data:
    driver: local
EOF

# Start containers
echo "Starting containers..."
docker-compose -f docker-compose.prod.yml up -d

# Wait for services to be healthy
echo "Waiting for services to start..."
sleep 10

# Check if backend is running
echo "Checking backend health..."
curl -f http://localhost:3000/health || echo "Warning: Backend health check failed"

# Check if frontend is running
echo "Checking frontend health..."
curl -f http://localhost/ || echo "Warning: Frontend health check failed"

# Seed database if needed (only on first deployment)
if [ "$SEED_DATABASE" = "true" ]; then
  echo "Seeding database..."
  docker exec blog-backend npm run seed
fi

echo ""
echo "========================================="
echo "Deployment completed successfully!"
echo "========================================="
echo "Frontend: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)"
echo "Backend API: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4):3000"
echo ""
