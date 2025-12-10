#!/bin/bash

# EC2 Instance Initialization Script
# Run this script on a fresh EC2 instance to set up the environment

set -e

echo "========================================="
echo "EC2 Instance Initialization"
echo "========================================="

# Update system packages
echo "Updating system packages..."
sudo yum update -y

# Install Docker
echo "Installing Docker..."
sudo yum install -y docker
sudo service docker start
sudo usermod -a -G docker ec2-user

# Install Docker Compose
echo "Installing Docker Compose..."
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Install AWS CLI (usually pre-installed on Amazon Linux 2)
echo "Checking AWS CLI..."
aws --version || {
  echo "Installing AWS CLI..."
  sudo yum install -y aws-cli
}

# Create application directory
echo "Creating application directory..."
mkdir -p ~/auto-generated-blog
cd ~/auto-generated-blog

# Configure Docker to start on boot
echo "Configuring Docker to start on boot..."
sudo systemctl enable docker

# Set up environment variables
echo "Setting up environment variables..."
cat > ~/.bash_profile << 'EOF'
# AWS Configuration
export AWS_REGION=us-east-1
export AWS_ACCOUNT_ID=your_aws_account_id_here

# Application Configuration
export HUGGINGFACE_API_KEY=your_huggingface_api_key_here
export SEED_DATABASE=true

# Add to PATH
export PATH=$PATH:/usr/local/bin
EOF

source ~/.bash_profile

echo ""
echo "========================================="
echo "EC2 Initialization Complete!"
echo "========================================="
echo ""
echo "Next steps:"
echo "1. Edit ~/.bash_profile and set your AWS_ACCOUNT_ID and HUGGINGFACE_API_KEY"
echo "2. Run: source ~/.bash_profile"
echo "3. Copy the deploy.sh script to ~/auto-generated-blog/"
echo "4. Run: chmod +x deploy.sh"
echo "5. Run: ./deploy.sh"
echo ""
echo "Note: You may need to log out and log back in for Docker group changes to take effect."
echo ""
